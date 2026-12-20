"use client";

// The forgot-password form in the sign-in forms' style (AuthForm), for the
// Rosé /forgot-password page inside AuthPage: the email field, the button,
// then a success line and a way back to log in. The same action and
// messages as PasswordEmailForm.

import Link from "next/link";
import { useState, useTransition } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  PasswordEmailSchema,
  PasswordEmailSchemaType,
} from "@/schemas/PasswordEmailSchema";
import FormField from "../FormField/FormField";
import Arrow from "@/components/shared/icons/Arrow/Arrow";
import { passwordEmail } from "../../../../actions/auth/password-email";
import styles from "../AuthPage/AuthForm.module.css";

export default function ForgotPasswordFields() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PasswordEmailSchemaType>({
    resolver: zodResolver(PasswordEmailSchema),
  });
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit: SubmitHandler<PasswordEmailSchemaType> = (data) => {
    setError("");
    startTransition(() => {
      passwordEmail(data).then((res) => {
        if (res?.error) setError(res.error);
        else if (res?.success) setSent(true);
      });
    });
  };

  return (
    <div className={styles.container}>
      {sent ? (
        <>
          <p className={`${styles.message} ${styles.messageSuccess}`}>
            Check your email for a link to reset your password. If it
            doesn&apos;t appear within a few minutes, check your spam folder.
          </p>
          <button
            type='button'
            className={styles.submit}
            onClick={() => setSent(false)}
          >
            Didn&apos;t get it? Send it again
            <span className={styles.box} aria-hidden='true'>
              <Arrow className={styles.arrow} />
            </span>
          </button>
        </>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <FormField
            id='email'
            register={register}
            errors={errors}
            placeholder='you@example.com'
            label='email'
            disabled={isPending}
          />
          {error ? (
            <p className={`${styles.message} ${styles.messageError}`}>
              {error}
            </p>
          ) : null}
          <button type='submit' className={styles.submit} disabled={isPending}>
            {isPending ? "Sending…" : "Send reset email"}
            <span className={styles.box} aria-hidden='true'>
              <Arrow className={styles.arrow} />
            </span>
          </button>
        </form>
      )}

      <p className={styles.switch}>
        Remembered it?{" "}
        <Link href='/login' className={styles.link}>
          Back to log in
        </Link>
      </p>
    </div>
  );
}
