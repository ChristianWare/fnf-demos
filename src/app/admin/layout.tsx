/* eslint-disable @typescript-eslint/no-explicit-any */
import styles from "./AdminLayout.module.css";
import theme from "@/components/shared/DashboardTheme/DashboardTheme.module.css";
import { auth } from "../../../auth";
import { redirect } from "next/navigation";
import AdminSideNav from "@/components/admin/AdminSideNav/AdminSideNav";
import Nav from "@/components/shared/Nav/Nav";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import { db } from "@/lib/db";
import { getOnboardingStatus } from "../../../actions/admin/onboarding";
import OnboardingChecklist from "@/components/admin/OnboardingChecklist/OnboardingChecklist";
import { getDesign } from "@/lib/design";
import RoseNav from "@/designs/rose/RoseNav/RoseNav";
import roseBook from "@/designs/rose/RoseBookPage/RoseBook.module.css";
import roseAdmin from "@/designs/rose/RoseAdmin/RoseAdmin.module.css";
import classic from "@/components/shared/ClassicTheme/ClassicTheme.module.css";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type AppRole = "USER" | "ADMIN" | "DRIVER";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session) redirect("/login?next=/admin");

  const roles: AppRole[] = Array.isArray((session.user as any)?.roles)
    ? (((session.user as any).roles as AppRole[]) ?? [])
    : [];

  const isAdmin = roles.includes("ADMIN");
  if (!isAdmin) redirect("/");

  const [pendingReview, onboarding, design] = await Promise.all([
    db.booking.count({ where: { status: "PENDING_REVIEW" } }),
    getOnboardingStatus(),
    getDesign(),
  ]);
  // Rosé: the Rosé nav (its menu carries the admin's sections at 1068px
  // and below) and the admin in Rosé's colours, type and corners.
  const rose = design === "rose";

  const bookingNeedsAttentionCount = pendingReview;

  return (
    <main
      className={
        rose
          ? `${roseBook.tokens} ${roseAdmin.admin}`
          : `${classic.tokens} ${classic.dash}`
      }
    >
      {rose ? <RoseNav solid /> : <Nav background='white' />}
      <LayoutWrapper>
        <section className={styles.container}>
          <div className={styles.content}>
            <div className={styles.left}>
              <div className={styles.AdminSideNavContainer}>
                <AdminSideNav
                  bookingNeedsAttentionCount={bookingNeedsAttentionCount}
                />
              </div>
            </div>
            <div className={`${styles.right} ${theme.theme}`} data-refresh-area>
              {children}
            </div>
          </div>
        </section>
      </LayoutWrapper>
      <OnboardingChecklist
        steps={onboarding.steps}
        allComplete={onboarding.allComplete}
        completedCount={onboarding.completedCount}
        totalCount={onboarding.totalCount}
      />
    </main>
  );
}
