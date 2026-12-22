/* eslint-disable react-hooks/incompatible-library */
"use client";

// The /reset-password form, inside AuthPage in the sign-in forms' style
// (AuthForm): the new password twice, then a line saying it's done and a
// way to log in. A link that's expired or wrong gets a way to ask for a
// new one.

import Link from "next/link";
import { useState, useTransition } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  PasswordResetSchema,
  PasswordResetSchemaType,
  passwordRequirements,
} from "@/schemas/PasswordResetSchema";
import { passwordReset } from "../../../../actions/auth/password-reset";
import FormField from "../FormField/FormField";
import PasswordRequirements from "../PasswordRequirements/PasswordRequirements";
import Arrow from "@/components/shared/icons/Arrow/Arrow";
import styles from "../AuthPage/AuthForm.module.css";

type Props = {
  token?: string;
  isValidToken?: boolean;
  email?: string;
};

function LinkButton({ href, text }: { href: string; text: string }) {
  return (
    <Link href={href} className={styles.submit}>
      {text}
      <span className={styles.box} aria-hidden='true'>
        <Arrow className={styles.arrow} />
      </span>
    </Link>
  );
}

export default function PasswordResetFormClient({
  token,
  isValidToken = false,
  email,
}: Props) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<PasswordResetSchemaType>({
    resolver: zodResolver(PasswordResetSchema),
    mode: "onChange",
  });

  const [isPending, startTransition] = useTransition();
  const [isComplete, setIsComplete] = useState(false);
  const [error, setError] = useState("");

  const password = watch("password", "");
  const confirmPassword = watch("confirmPassword", "");

  const isPasswordValid =
    password.length >= passwordRequirements.minLength &&
    passwordRequirements.hasUppercase.test(password) &&
    passwordRequirements.hasNumber.test(password);

  const isConfirmPasswordValid =
    confirmPassword.length > 0 && password === confirmPassword;

  const onSubmit: SubmitHandler<PasswordResetSchemaType> = (data) => {
    setError("");
    if (!token) {
      setError("This link is missing its code. Use the link from your email.");
      return;
    }
    startTransition(() => {
      passwordReset(data, token).then((res) => {
        if (res?.error) setError(res.error);
        else if (res?.success) setIsComplete(true);
      });
    });
  };

  // Expired or wrong link
  if (!isValidToken && !isComplete) {
    return (
      <div className={styles.container}>
        <p className={`${styles.message} ${styles.messageError}`} role='alert'>
          This reset link is invalid or has expired. Reset links work for one
          hour.
        </p>
        <LinkButton href='/forgot-password' text='Send a new link' />
        <p className={styles.switch}>
          Remembered it?{" "}
          <Link href='/login' className={styles.link}>
            Back to log in
          </Link>
        </p>
      </div>
    );
  }

  // Done
  if (isComplete) {
    return (
      <div className={styles.container}>
        <p
          className={`${styles.message} ${styles.messageSuccess}`}
          role='status'
        >
          Your password is updated. Log in with your new password.
        </p>
        <LinkButton href='/login' text='Log in' />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        {email ? (
          <p className={styles.secondary}>
            New password for <strong>{email}</strong>
          </p>
        ) : null}

        <FormField
          id='password'
          register={register}
          errors={errors}
          label='New password'
          disabled={isPending}
          type='password'
          eye
          isValid={isPasswordValid && password.length > 0}
        >
          {password.length > 0 && !errors.password && (
            <PasswordRequirements password={password} />
          )}
        </FormField>

        <FormField
          id='confirmPassword'
          register={register}
          errors={errors}
          label='Confirm password'
          disabled={isPending}
          type='password'
          eye
          isValid={isConfirmPasswordValid}
        />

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
          disabled={isPending || !isPasswordValid || !isConfirmPasswordValid}
        >
          {isPending ? "Updating…" : "Update password"}
          <span className={styles.box} aria-hidden='true'>
            <Arrow className={styles.arrow} />
          </span>
        </button>
      </form>

      <p className={styles.switch}>
        Remembered it?{" "}
        <Link href='/login' className={styles.link}>
          Back to log in
        </Link>
      </p>
    </div>
  );
}
