// Demos made before the Trash held more than bookings have no TrashItem
// table: their schema was built from the Prisma schema of the day
// (src/lib/platform/provision.ts). This adds it, once per schema per
// server process, before anything reads or writes the Trash. New demos
// and the main site (npm run db:push) already have it, so it does nothing.

import { currentDb } from "@/lib/db";

const ready = new WeakSet<object>();

const STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS "TrashItem" (
    "id" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "detail" TEXT,
    "data" JSONB NOT NULL,
    "deletedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deletedById" TEXT,
    CONSTRAINT "TrashItem_pkey" PRIMARY KEY ("id")
  )`,
  `CREATE INDEX IF NOT EXISTS "TrashItem_kind_idx" ON "TrashItem"("kind")`,
  `CREATE INDEX IF NOT EXISTS "TrashItem_deletedAt_idx" ON "TrashItem"("deletedAt")`,
];

export async function ensureTrashTable() {
  const client = await currentDb();
  if (ready.has(client)) return;
  try {
    for (const sql of STATEMENTS) await client.$executeRawUnsafe(sql);
    ready.add(client);
  } catch {
    // An ended demo refuses writes; its Trash just reads as empty.
  }
}
