"use client";

// /email-verification: checks the link from the sign-up email, inside
// AuthPage in the sign-in forms' style (AuthForm). A line while it checks,
// then either "confirmed" with a way to log in, or what went wrong with a
// way to try again.

import Link from "next/link";
import { useEffect, useState } from "react";
import { verifyEmail } from "../../../../actions/auth/email-verification";
import Arrow from "@/components/shared/icons/Arrow/Arrow";
import styles from "../AuthPage/AuthForm.module.css";

type Props = { token?: string };

export default function EmailVerificationClient({ token }: Props) {
  const [error, setError] = useState<string | undefined>("");
  const [success, setSuccess] = useState<string | undefined>("");
  const [pending, setPending] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;

    (async () => {
      setPending(true);

      if (!token) {
        if (!isMounted) return;
        setError(
          "This link is missing its code. Use the link from your email.",
        );
        setPending(false);
        return;
      }

      try {
        const res = await verifyEmail(token);
        if (!isMounted) return;
        setSuccess(res?.success);
        setError(res?.error);
      } catch {
        if (!isMounted) return;
        setError(
          "Something went wrong confirming your email. Please try again.",
        );
      } finally {
        if (isMounted) setPending(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [token]);

  if (pending) {
    return (
      <div className={styles.container}>
        <p className={styles.message} role='status'>
          Checking your link…
        </p>
      </div>
    );
  }

  if (success) {
    return (
      <div className={styles.container}>
        <p
          className={`${styles.message} ${styles.messageSuccess}`}
          role='status'
        >
          {success} You can now log in to book, pay and manage your rides.
        </p>
        <Link href='/login' className={styles.submit}>
          Log in
          <span className={styles.box} aria-hidden='true'>
            <Arrow className={styles.arrow} />
          </span>
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <p className={`${styles.message} ${styles.messageError}`} role='alert'>
        {error || "This link didn't work."}
      </p>
      <p className={styles.switch}>
        Already confirmed?{" "}
        <Link href='/login' className={styles.link}>
          Log in
        </Link>
        . New here?{" "}
        <Link href='/register' className={styles.link}>
          Create an account
        </Link>
        .
      </p>
    </div>
  );
}
