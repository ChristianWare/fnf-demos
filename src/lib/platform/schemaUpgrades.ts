// Each demo's tables were built from the Prisma schema of the day it was
// made (src/lib/platform/provision.ts). What was added since is brought in
// here, the first time a demo is used after a deploy (once per demo per
// server process), before anything reads it. New demos and the main site
// (npm run db:push) already have it all, so it's one quick check.
//
// So far:
// - Service add-ons (the ServiceAddon table, three BookingAddon columns).
//   A demo that gets the table here also gets the default add-ons
//   (src/lib/booking/addonDefaults.ts), so its extra stops keep working.
// - The shared logins (src/lib/platform/demoLogins.ts): a demo's own
//   admin@<address>.example, driver@… and rider@… become admin@email.com,
//   driver@email.com and rider@email.com, all with the shared password.
// - Five months of sample rides, drivers and riders (sampleHistory.ts), for
//   demos made before they came in.

import type { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { missingDefaultAddons } from "@/lib/booking/addonDefaults";
import { DEMO_LOGINS } from "@/lib/platform/demoLogins";
import { prismaBase } from "@/lib/platform/prismaBase";
import {
  addSampleHistory,
  hasSampleHistory,
} from "@/lib/platform/sampleHistory";
import { marketById } from "@/markets";

const upgraded = new Map<PrismaClient, Promise<void>>();

export function upgradeDemoSchema(
  client: PrismaClient,
  schema: string,
): Promise<void> {
  let job = upgraded.get(client);
  if (!job) {
    job = run(client, schema).catch((err) => {
      // Try again on the next request (the demo may be mid-build, or the
      // database busy). Reads of the new parts fail meanwhile.
      upgraded.delete(client);
      console.error(`Demo schema upgrade failed (${schema}):`, err);
    });
    upgraded.set(client, job);
  }
  return job;
}

async function run(client: PrismaClient, schema: string) {
  await addons(client, schema);
  await sharedLogins(client, schema);
  await sampleMonths(client, schema);
}

async function addons(client: PrismaClient, schema: string) {
  const q = (name: string) => `"${schema}"."${name}"`;

  const [state] = await client.$queryRawUnsafe<
    { has_table: boolean; has_columns: boolean }[]
  >(
    `SELECT to_regclass($1) IS NOT NULL AS has_table,
            EXISTS (
              SELECT 1 FROM information_schema.columns
              WHERE table_schema = $2 AND table_name = 'BookingAddon'
                AND column_name = 'waived'
            ) AS has_columns`,
    q("ServiceAddon"),
    schema,
  );
  if (state?.has_table && state?.has_columns) return;

  await client.$transaction(
    async (tx) => {
      // One upgrade at a time per demo (another server may be on it too),
      // and every step is safe to repeat.
      await tx.$executeRawUnsafe(
        `SELECT pg_advisory_xact_lock(hashtext($1))`,
        `${schema}:addons`,
      );
      await tx.$executeRawUnsafe(
        `ALTER TABLE ${q("BookingAddon")}
           ADD COLUMN IF NOT EXISTS "serviceAddonId" TEXT,
           ADD COLUMN IF NOT EXISTS "toDriver" BOOLEAN NOT NULL DEFAULT false,
           ADD COLUMN IF NOT EXISTS "waived" BOOLEAN NOT NULL DEFAULT false`,
      );

      await tx.$executeRawUnsafe(
        `CREATE TABLE IF NOT EXISTS ${q("ServiceAddon")} (
           "id" TEXT NOT NULL,
           "serviceTypeId" TEXT NOT NULL,
           "type" ${q("AddonType")} NOT NULL,
           "label" TEXT NOT NULL,
           "description" TEXT,
           "priceCents" INTEGER NOT NULL,
           "perItem" BOOLEAN NOT NULL DEFAULT false,
           "maxQuantity" INTEGER NOT NULL DEFAULT 1,
           "toDriver" BOOLEAN NOT NULL DEFAULT false,
           "active" BOOLEAN NOT NULL DEFAULT true,
           "sortOrder" INTEGER NOT NULL DEFAULT 0,
           "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
           "updatedAt" TIMESTAMP(3) NOT NULL,
           CONSTRAINT "ServiceAddon_pkey" PRIMARY KEY ("id"),
           CONSTRAINT "ServiceAddon_serviceTypeId_fkey"
             FOREIGN KEY ("serviceTypeId") REFERENCES ${q("ServiceType")}("id")
             ON DELETE CASCADE ON UPDATE CASCADE
         )`,
      );
      await tx.$executeRawUnsafe(
        `CREATE INDEX IF NOT EXISTS "ServiceAddon_serviceTypeId_idx"
           ON ${q("ServiceAddon")}("serviceTypeId")`,
      );

      // A demo new to add-ons gets its extra stop price and Meet & Greet
      // (only once: never on top of add-ons it already has).
      if ((await tx.serviceAddon.count()) > 0) return;
      const services = await tx.serviceType.findMany({
        select: { id: true, pricingStrategy: true, airportLeg: true },
      });
      const rows = services.flatMap((s) => missingDefaultAddons(s));
      if (rows.length) await tx.serviceAddon.createMany({ data: rows });
    },
    { maxWait: 10_000, timeout: 30_000 },
  );
}

let passwordHash: Promise<string> | null = null;

async function sharedLogins(client: PrismaClient, schema: string) {
  const users = `"${schema}"."User"`;
  const [state] = await client.$queryRawUnsafe<{ done: boolean }[]>(
    `SELECT EXISTS (SELECT 1 FROM ${users} WHERE email = $1) AS done`,
    DEMO_LOGINS.admin,
  );
  if (state?.done) return;

  passwordHash ??= bcrypt.hash(DEMO_LOGINS.password, 10);
  const hash = await passwordHash;

  // Only the three logins the demo was made with; anyone the prospect
  // added keeps their own. Safe to repeat: a name that's taken is skipped.
  for (const who of ["admin", "driver", "rider"] as const) {
    await client.$executeRawUnsafe(
      `UPDATE ${users} SET email = $1, password = $2
        WHERE email LIKE $3
          AND NOT EXISTS (SELECT 1 FROM ${users} WHERE email = $1)`,
      DEMO_LOGINS[who],
      hash,
      `${who}@%.example`,
    );
  }
}

async function sampleMonths(client: PrismaClient, schema: string) {
  if (await hasSampleHistory(client)) return;

  // The demo's own logins: none yet means it's still being made, and
  // making it adds the months itself (provision.ts).
  const users = await client.user.findMany({
    where: {
      email: { in: [DEMO_LOGINS.admin, DEMO_LOGINS.driver, DEMO_LOGINS.rider] },
    },
    select: { id: true, email: true },
  });
  const id = (email: string) => users.find((u) => u.email === email)?.id;
  const adminId = id(DEMO_LOGINS.admin);
  const driverId = id(DEMO_LOGINS.driver);
  const riderId = id(DEMO_LOGINS.rider);
  if (!adminId || !driverId || !riderId) return;

  const [row] = await prismaBase.$queryRawUnsafe<{ market_id: string }[]>(
    `SELECT market_id FROM platform.demos WHERE schema_name = $1 LIMIT 1`,
    schema,
  );
  if (!row) return;

  await addSampleHistory(client, schema, marketById(row.market_id), {
    adminId,
    driverId,
    riderId,
  });
}
