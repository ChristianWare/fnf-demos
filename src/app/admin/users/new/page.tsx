import Link from "next/link";
import Arrow from "@/components/shared/icons/Arrow/Arrow";
import NewPersonForm from "@/components/admin/NewAccountForms/NewPersonForm";
import styles from "@/components/admin/NewAccountForms/NewAccountForms.module.css";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default function NewUserPage() {
  return (
    <section className={styles.page}>
      <h1 className={`${styles.heading} h2`}>New User</h1>
      <Link href='/admin/users' className='backBtn'>
        <Arrow className='backArrow' /> Back
      </Link>
      <p className={styles.intro}>
        Add a rider, driver or admin. Their account is ready to use straight
        away, with no email to confirm.
      </p>
      <NewPersonForm kind='user' />
    </section>
  );
}
