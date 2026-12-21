// scripts/setup-addons.ts
//
// One-off setup for service add-ons on the MAIN site (Admin → Services →
// a service → Add-ons). Demos set themselves up: new ones when they're made,
// older ones the first time they're opened after the update
// (src/lib/platform/schemaUpgrades.ts).
//
// Extra stops used to be $15 everywhere, built into the code; now each
// service has its own "Extra stop" price, and a service without one takes
// no extra stops. This keeps today's behaviour and adds Meet & Greet (see
// src/lib/booking/addonDefaults.ts):
//
//   - Every service that isn't hourly gets "Extra stop" at $15 per stop
//     (unless it already has one).
//   - Every airport-pickup service gets "Meet & Greet" (unless it already
//     has one): free, since the site says meet & greet is free.
//
//   Report only (changes nothing):   npx tsx scripts/setup-addons.ts
//   Write the add-ons:               npx tsx scripts/setup-addons.ts --apply
//
// Safe to run more than once. Prices can be changed in the admin afterwards.
// Uses DATABASE_URL from .env.local (or .env).

import { config } from "dotenv";
import { PrismaClient } from "@prisma/client";
import { missingDefaultAddons } from "../src/lib/booking/addonDefaults";

config({ path: ".env.local" });
config();

const usd = (cents: number) =>
  cents > 0 ? `$${(cents / 100).toFixed(2)}` : "free";

async function main() {
  const apply = process.argv.includes("--apply");
  const db = new PrismaClient();
  try {
    const services = await db.serviceType.findMany({
      orderBy: { sortOrder: "asc" },
      select: {
        id: true,
        name: true,
        pricingStrategy: true,
        airportLeg: true,
        addons: { select: { type: true } },
      },
    });

    const todo = services.flatMap((s) =>
      missingDefaultAddons(s).map((data) => ({
        service: s.name,
        what:
          data.type === "EXTRA_STOP"
            ? `Extra stop, ${usd(data.priceCents)} per stop`
            : `Meet & Greet, ${usd(data.priceCents)}`,
        data,
      })),
    );

    if (todo.length === 0) {
      console.log("Every service is already set up. Nothing to do.");
      return;
    }

    console.log(`${todo.length} add-on(s) to set up:\n`);
    for (const t of todo) console.log(`  ${t.service}: ${t.what}`);

    if (!apply) {
      console.log(
        "\nReport only. Nothing was changed. Re-run with --apply to add them.",
      );
      return;
    }
    for (const t of todo) await db.serviceAddon.create({ data: t.data });
    console.log(`\nAdded ${todo.length} add-on(s).`);
  } finally {
    await db.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
