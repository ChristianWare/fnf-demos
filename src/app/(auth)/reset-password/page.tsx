import { redirect } from "next/navigation";
import PasswordResetFormClient from "@/components/auth/PasswordResetFormClient/PasswordResetFormClient";
import AuthPage from "@/components/auth/AuthPage/AuthPage";
import Nav from "@/components/shared/Nav/Nav";
import RoseNav from "@/designs/rose/RoseNav/RoseNav";
import { getPasswordResetTokenByToken } from "@/lib/passwordResetToken";
import { getDesign } from "@/lib/design";
import { SITE } from "@/config/site";

export const metadata = {
  title: "Reset Password",
  description: `Reset your ${SITE.name} account password.`,
};

type Props = {
  searchParams: Promise<{ token?: string }>;
};

export default async function ResetPasswordPage({ searchParams }: Props) {
  const { token } = await searchParams;

  if (!token) {
    redirect("/forgot-password");
  }

  const tokenRecord = await getPasswordResetTokenByToken(token);
  const isValidToken =
    !!tokenRecord && new Date(tokenRecord.expires) > new Date();

  return (
    <main>
      {(await getDesign()) === "rose" ? <RoseNav solid /> : <Nav />}
      <AuthPage
        eyebrow='Password'
        heading={
          <>
            Choose a
            <br />
            new password
          </>
        }
        intro='Pick a new password for your account, then log in with it.'
        panelTitle='A good password'
        steps={[
          {
            title: "At least 8 characters",
            copy: "Longer is stronger. A short phrase works well.",
          },
          {
            title: "One uppercase letter",
            copy: "Anywhere in the password.",
          },
          {
            title: "One number",
            copy: "Again, anywhere you like.",
          },
        ]}
        panelNote='Reset links work for one hour. If yours has expired, ask for a new one.'
      >
        <PasswordResetFormClient
          token={token}
          isValidToken={isValidToken}
          email={tokenRecord?.email}
        />
      </AuthPage>
    </main>
  );
}
