import Link from "next/link";
import Arrow from "@/components/shared/icons/Arrow/Arrow";
import NewPersonForm from "@/components/admin/NewAccountForms/NewPersonForm";
import styles from "@/components/admin/NewAccountForms/NewAccountForms.module.css";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default function NewDriverPage() {
  return (
    <section className={styles.page}>
      <h1 className={`${styles.heading} h2`}>New Driver</h1>
      <Link href='/admin/drivers' className='backBtn'>
        <Arrow className='backArrow' /> Back
      </Link>
      <p className={styles.intro}>
        Add a driver. They can sign in to the driver dashboard straight away,
        with no email to confirm, and you can assign them rides.
      </p>
      <NewPersonForm kind='driver' />
    </section>
  );
}
