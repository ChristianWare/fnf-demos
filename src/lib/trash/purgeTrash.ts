// Empties the trash: bookings deleted more than TRASH_RETENTION_DAYS ago
// are removed for good, except ones with a payment record (accounting
// history stays in the trash), and so is everything else in the Trash
// (users, drivers, accounts, codes...). Runs against the current schema:
// the main site's from its own cron, each demo's from the daily demo job.

import { db } from "@/lib/db";
import { TRASH_RETENTION_DAYS } from "@/lib/booking/trashRetention";
import { ensureTrashTable } from "./ensureTable";

export { TRASH_RETENTION_DAYS };

export async function purgeTrash() {
  const cutoff = new Date(
    Date.now() - TRASH_RETENTION_DAYS * 24 * 60 * 60 * 1000,
  );

  const purged = await db.booking.deleteMany({
    where: { deletedAt: { lt: cutoff }, payment: { is: null } },
  });

  const retainedWithPayments = await db.booking.count({
    where: { deletedAt: { lt: cutoff } },
  });

  await ensureTrashTable();
  const purgedItems = await db.trashItem.deleteMany({
    where: { deletedAt: { lt: cutoff } },
  });

  return {
    purged: purged.count,
    purgedItems: purgedItems.count,
    retainedWithPayments,
  };
}
