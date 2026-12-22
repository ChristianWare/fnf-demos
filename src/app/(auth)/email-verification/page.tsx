import EmailVerificationClient from "@/components/auth/EmailVerificationClient/EmailVerificationClient";
import AuthPage from "@/components/auth/AuthPage/AuthPage";
import Nav from "@/components/shared/Nav/Nav";
import RoseNav from "@/designs/rose/RoseNav/RoseNav";
import { getDesign } from "@/lib/design";

export default async function EmailVerificationPage({
  searchParams,
}: {
  searchParams?: Promise<{ token?: string }>;
}) {
  const sp = (await searchParams) ?? {};
  const token = typeof sp.token === "string" ? sp.token : undefined;

  return (
    <main>
      {(await getDesign()) === "rose" ? <RoseNav solid /> : <Nav />}
      <AuthPage
        eyebrow='Create account'
        heading={
          <>
            Confirm your
            <br />
            email
          </>
        }
        intro='One last step: we check the link from your email, then your account is ready.'
        panelTitle='Your account'
        steps={[
          {
            title: "Every ride in one place",
            copy: "Upcoming and past trips, and where each request stands.",
          },
          {
            title: "Payments and receipts",
            copy: "Pay by link when dispatch approves a trip, and keep every receipt.",
          },
          {
            title: "Book faster",
            copy: "Your details are saved, so the next ride takes less time.",
          },
        ]}
      >
        <EmailVerificationClient token={token} />
      </AuthPage>
    </main>
  );
}
