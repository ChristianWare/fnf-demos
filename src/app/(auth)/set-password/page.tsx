// src/app/set-password/page.tsx
import { redirect } from "next/navigation";
import Nav from "@/components/shared/Nav/Nav";
import RoseNav from "@/designs/rose/RoseNav/RoseNav";
import AuthPage from "@/components/auth/AuthPage/AuthPage";
import { getDesign } from "@/lib/design";
import SetPasswordFormClient from "./SetPasswordFormClient";
import { validatePasswordSetToken } from "@/lib/corporateOnboarding";

export const runtime = "nodejs";

export const metadata = {
  title: "Set Your Password",
  description: "Set your password to access your corporate account dashboard.",
};

type Props = {
  searchParams: Promise<{ token?: string }>;
};

export default async function SetPasswordPage({ searchParams }: Props) {
  const { token } = await searchParams;

  // No token? Redirect to login
  if (!token) {
    redirect("/login");
  }

  // Validate token exists and isn't expired
  const user = await validatePasswordSetToken(token);
  const isValidToken = !!user;

  const firstName = (user?.name ?? "").split(" ")[0];

  return (
    <main>
      {(await getDesign()) === "rose" ? <RoseNav solid /> : <Nav />}
      <AuthPage
        eyebrow='Corporate account'
        heading={
          firstName ? (
            <>
              Welcome, {firstName}.
              <br />
              Set your password
            </>
          ) : (
            <>
              Set your
              <br />
              password
            </>
          )
        }
        intro='Choose a password to open your corporate dashboard.'
        panelTitle='Your corporate account'
        steps={[
          {
            title: "Book for your team",
            copy: "Book rides for anyone on your team, or for a guest.",
          },
          {
            title: "One monthly invoice",
            copy: "Every ride on one invoice, listed ride by ride.",
          },
          {
            title: "Spend reports",
            copy: "See what you spend by month, by department and by employee.",
          },
        ]}
      >
        <SetPasswordFormClient
          token={token}
          isValidToken={isValidToken}
          email={user?.email ?? undefined}
        />
      </AuthPage>
    </main>
  );
}
