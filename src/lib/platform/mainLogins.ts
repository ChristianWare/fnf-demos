// The shared demo logins (demoLogins.ts) on the main site too, so its
// login page works the same as a demo's: admin@email.com, driver@email.com
// and rider@email.com, all with the shared password. Made the first time
// the login page is opened (once per server process); an account that's
// already there is left as it is.

import bcrypt from "bcryptjs";
import { Role } from "@prisma/client";
import { prismaBase } from "./prismaBase";
import { DEMO_LOGINS } from "./demoLogins";

const PEOPLE = [
  { email: DEMO_LOGINS.admin, name: "Demo Admin", roles: [Role.ADMIN] },
  { email: DEMO_LOGINS.driver, name: "Sample Driver", roles: [Role.DRIVER] },
  { email: DEMO_LOGINS.rider, name: "Sample Rider", roles: [Role.USER] },
];

let ready: Promise<void> | null = null;

export function ensureMainDemoLogins(): Promise<void> {
  ready ??= (async () => {
    const have = await prismaBase.user.findMany({
      where: { email: { in: PEOPLE.map((p) => p.email) } },
      select: { email: true },
    });
    const missing = PEOPLE.filter(
      (p) => !have.some((h) => h.email === p.email),
    );
    if (!missing.length) return;
    const password = await bcrypt.hash(DEMO_LOGINS.password, 10);
    for (const p of missing) {
      await prismaBase.user.create({
        data: { ...p, password, emailVerified: new Date() },
      });
    }
  })().catch((err) => {
    // Try again on the next visit.
    ready = null;
    console.error("Couldn't add the demo logins to the main site:", err);
  });
  return ready;
}
