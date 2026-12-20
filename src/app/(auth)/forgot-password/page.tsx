import { auth } from "../../../../auth";
import { redirect } from "next/navigation";
import PasswordEmailForm from "@/components/auth/PasswordEmailForm/PasswordEmailForm";
import Nav from "@/components/shared/Nav/Nav";
import { SITE } from "@/config/site";
import { getDesign } from "@/lib/design";
import RoseNav from "@/designs/rose/RoseNav/RoseNav";
import AuthPage from "@/components/auth/AuthPage/AuthPage";
import ForgotPasswordFields from "@/components/auth/PasswordEmailForm/ForgotPasswordFields";

export const metadata = {
  title: "Forgot Password",
  description: `Reset your ${SITE.name} account password.`,
};

export default async function ForgotPasswordPage() {
  const session = await auth();

  // Already logged in? Redirect to profile to change password there
  if (session) {
    redirect("/dashboard/profile");
  }

  // Rosé: the sign-in pages' layout, with the steps to a new password.
  if ((await getDesign()) === "rose") {
    return (
      <main>
        <RoseNav solid />
        <AuthPage
          eyebrow='Password'
          heading='Forgot your password?'
          intro="Enter your email address and we'll send you a link to reset your password."
          panelTitle='How it works'
          steps={[
            {
              title: "Enter your email",
              copy: "The one you use to log in.",
            },
            {
              title: "Open the link",
              copy: "We email you a link to reset your password.",
            },
            {
              title: "Choose a new password",
              copy: "Then log in and carry on where you left off.",
            },
          ]}
          panelNote={
            <>
              Booked without an account? Your confirmation email has a link to
              track your ride.
            </>
          }
        >
          <ForgotPasswordFields />
        </AuthPage>
      </main>
    );
  }

  return (
    <main>
      <Nav background='white' />
      <PasswordEmailForm />
    </main>
  );
}
