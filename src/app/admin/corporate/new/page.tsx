import Link from "next/link";
import Arrow from "@/components/shared/icons/Arrow/Arrow";
import NewCorporateAccountForm from "@/components/admin/NewAccountForms/NewCorporateAccountForm";
import styles from "@/components/admin/NewAccountForms/NewAccountForms.module.css";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default function NewCorporateAccountPage() {
  return (
    <section className={styles.page}>
      <h1 className={`${styles.heading} h2`}>New Corporate Account</h1>
      <Link href='/admin/corporate' className='backBtn'>
        <Arrow className='backArrow' /> Back
      </Link>
      <p className={styles.intro}>
        Add a company without an inquiry. The main contact can sign in to the
        corporate dashboard straight away, with no email to confirm.
      </p>
      <NewCorporateAccountForm />
    </section>
  );
}
