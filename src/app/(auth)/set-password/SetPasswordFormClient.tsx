"use client";

// /set-password: a new corporate account's first password, inside AuthPage
// in the sign-in forms' style (AuthForm). The password twice, then a line
// saying it's done and a way to log in. An expired link gets a way to ask
// for a new one.

import Link from "next/link";
import { useState, useTransition } from "react";
import { setCorporatePassword } from "../../../../actions/corporate/setPassword";
import PasswordRequirements from "@/components/auth/PasswordRequirements/PasswordRequirements";
import Arrow from "@/components/shared/icons/Arrow/Arrow";
import { SITE } from "@/config/site";
import styles from "@/components/auth/AuthPage/AuthForm.module.css";
import field from "@/components/auth/FormField/FormField.module.css";

type Props = {
  token: string;
  isValidToken: boolean;
  email?: string;
};

function Box() {
  return (
    <span className={styles.box} aria-hidden='true'>
      <Arrow className={styles.arrow} />
    </span>
  );
}

export default function SetPasswordFormClient({
  token,
  isValidToken,
  email,
}: Props) {
  const [isPending, startTransition] = useTransition();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const hasMinLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const passwordValid = hasMinLength && hasUppercase && hasNumber;
  const passwordsMatch = password === confirmPassword && password.length > 0;
  const allValid = passwordValid && passwordsMatch;
  const mismatch = confirmPassword.length > 0 && !passwordsMatch;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!allValid) return;
    setError("");
    startTransition(async () => {
      const res = await setCorporatePassword(token, password);
      if (res.ok) setSuccess(true);
      else setError(res.error ?? "Something went wrong.");
    });
  }

  // Expired or wrong link
  if (!isValidToken) {
    return (
      <div className={styles.container}>
        <p className={`${styles.message} ${styles.messageError}`} role='alert'>
          This password link is invalid or has expired. Email us and we&apos;ll
          send you a new one.
        </p>
        <a href={`mailto:${SITE.email.info}`} className={styles.submit}>
          Email {SITE.name}
          <Box />
        </a>
      </div>
    );
  }

  // Done
  if (success) {
    return (
      <div className={styles.container}>
        <p
          className={`${styles.message} ${styles.messageSuccess}`}
          role='status'
        >
          Your password is set. Log in to open your corporate dashboard.
        </p>
        <Link href='/login' className={styles.submit}>
          Log in
          <Box />
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        {email ? (
          <p className={styles.secondary}>
            Password for <strong>{email}</strong>
          </p>
        ) : null}

        <div className={field.formGroup}>
          <label htmlFor='password' className={field.label}>
            Password
          </label>
          <input
            id='password'
            type='password'
            autoComplete='new-password'
            className={`${field.input} ${passwordValid ? field.inputValid : ""}`}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isPending}
            autoFocus
          />
          {password.length > 0 && <PasswordRequirements password={password} />}
        </div>

        <div className={field.formGroup}>
          <label htmlFor='confirmPassword' className={field.label}>
            Confirm password
          </label>
          <input
            id='confirmPassword'
            type='password'
            autoComplete='new-password'
            className={`${field.input} ${
              mismatch
                ? field.inputError
                : passwordsMatch
                  ? field.inputValid
                  : ""
            }`}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={isPending}
          />
          {mismatch && (
            <span className={field.error} role='alert'>
              The passwords don&apos;t match yet.
            </span>
          )}
        </div>

        {error ? (
          <p
            className={`${styles.message} ${styles.messageError}`}
            role='alert'
          >
            {error}
          </p>
        ) : null}

        <button
          type='submit'
          className={styles.submit}
          disabled={!allValid || isPending}
        >
          {isPending ? "Setting your password…" : "Set password"}
          <Box />
        </button>
      </form>
    </div>
  );
}
