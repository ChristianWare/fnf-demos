import { auth } from "../../../../auth";
import { redirect } from "next/navigation";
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

  if (session) {
    redirect("/dashboard/profile");
  }

  return (
    <main>
      {(await getDesign()) === "rose" ? <RoseNav solid /> : <Nav />}
      <AuthPage
        eyebrow='Password'
        heading={
          <>
            Forgot your
            <br />
            password?
          </>
        }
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
