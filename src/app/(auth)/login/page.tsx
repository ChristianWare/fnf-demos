/* eslint-disable @typescript-eslint/no-explicit-any */
import { auth } from "../../../../auth";
import { redirect } from "next/navigation";
import LoginPageIntro from "@/components/loginPage/LoginPageIntro/LoginPageIntro";
import Nav from "@/components/shared/Nav/Nav";
import RoseNav from "@/designs/rose/RoseNav/RoseNav";
import { getDesign } from "@/lib/design";
import { getDemoContext } from "@/lib/platform/context";
import { ensureMainDemoLogins } from "@/lib/platform/mainLogins";
import { DEMO_LOGINS } from "@/lib/platform/demoLogins";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type AppRole = "USER" | "ADMIN" | "DRIVER" | "CORPORATE";

function roleHomeFromRoles(roles: AppRole[]) {
  if (roles.includes("ADMIN")) return "/admin";
  if (roles.includes("DRIVER")) return "/driver-dashboard";
  if (roles.includes("CORPORATE")) return "/corporate";
  return "/dashboard";
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams?: Promise<{ next?: string }>;
}) {
  const session = await auth();

  if (session) {
    const user = session.user as any;
    const rawRoles =
      user?.roles ??
      (session as any)?.roles ??
      (session as any)?.token?.roles ??
      null;

    const roles: AppRole[] = Array.isArray(rawRoles)
      ? (rawRoles as AppRole[])
      : ["USER"];

    const roleBasedHome = roleHomeFromRoles(roles);

    // Role-specific areas that should never be overridden by `next`
    const roleOwnedPrefixes = [
      "/admin",
      "/driver-dashboard",
      "/corporate",
      "/dashboard",
    ];

    const resolvedParams = await searchParams;
    const next = resolvedParams?.next;

    const useNext =
      next &&
      next.startsWith("/") &&
      !roleOwnedPrefixes.some((prefix) => next.startsWith(prefix));

    redirect(useNext ? next : roleBasedHome);
  }

  // The main site gets the same logins as the demos (each demo's are
  // made with it, or switched over in schemaUpgrades.ts).
  if ((await getDemoContext()).kind === "main") await ensureMainDemoLogins();

  return (
    <main>
      {(await getDesign()) === "rose" ? <RoseNav solid /> : <Nav />}
      {/* The demo logins, the admin's filled in */}
      <LoginPageIntro demo={DEMO_LOGINS} />
    </main>
  );
}
