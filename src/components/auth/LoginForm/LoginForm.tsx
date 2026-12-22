"use client";

// The sign-in form on /login. After signing in, the rider goes to `next`
// when it's a path on this site (the track page sends them back to their
// ride), otherwise to their account. An address that isn't confirmed yet
// gets a new confirmation link instead, and stays on the page.
//
// On a demo, the shared demo logins (src/lib/platform/demoLogins.ts) sit
// above the fields, the admin's already filled in, and a tap on Admin,
// Driver or Rider fills that one in instead.

import Link from "next/link";
import { useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginSchema, LoginSchemaType } from "@/schemas/LoginSchema";
import FormField from "../FormField/FormField";
import Arrow from "@/components/shared/icons/Arrow/Arrow";
import { login } from "../../../../actions/auth/login";
import styles from "../AuthPage/AuthForm.module.css";

export type DemoLoginSet = {
  admin: string;
  driver: string;
  rider: string;
  password: string;
};

const ROLES = [
  ["admin", "Admin"],
  ["driver", "Driver"],
  ["rider", "Rider"],
] as const;

export default function LoginForm({
  demo = null,
}: {
  /** On a demo: its logins, shown and filled in. */
  demo?: DemoLoginSet | null;
}) {
  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    formState: { errors },
  } = useForm<LoginSchemaType>({
    resolver: zodResolver(LoginSchema),
    defaultValues: demo
      ? { email: demo.admin, password: demo.password }
      : undefined,
  });
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | undefined>("");
  const [success, setSuccess] = useState<string | undefined>("");

  const [role, setRole] = useState<(typeof ROLES)[number][0]>("admin");

  const pickRole = (r: (typeof ROLES)[number][0]) => {
    if (!demo) return;
    setRole(r);
    setValue("email", demo[r]);
    setValue("password", demo.password);
    clearErrors();
    setError("");
  };

  const searchParams = useSearchParams();
  const router = useRouter();

  const next = searchParams.get("next");
  const safeNext = next && next.startsWith("/") ? next : null;
  const nextQuery = safeNext ? `?next=${encodeURIComponent(safeNext)}` : "";

  const urlError =
    searchParams.get("error") === "OAuthAccountNotLinked"
      ? "This email is already used with another way of signing in."
      : "";

  const onSubmit: SubmitHandler<LoginSchemaType> = (data) => {
    setError("");
    setSuccess("");

    startTransition(() => {
      login(data, safeNext).then((res) => {
        if (res?.error) {
          setError(res.error);
          return;
        }

        // Not confirmed yet: a new link went out. Stay here.
        if (res?.success) {
          setSuccess(
            "Your email isn't confirmed yet. We've sent you a new link: open it, then log in.",
          );
          return;
        }

        router.replace(safeNext ?? "/dashboard");
        router.refresh();
      });
    });
  };

  return (
    <div className={styles.container}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className={styles.form}
        autoComplete='off'
        noValidate
      >
        {/* Honeypot inputs */}
        <input
          className={styles.honeypot}
          type='text'
          name='fake-username'
          autoComplete='username'
          tabIndex={-1}
          aria-hidden='true'
        />
        <input
          className={styles.honeypot}
          type='password'
          name='fake-password'
          autoComplete='new-password'
          tabIndex={-1}
          aria-hidden='true'
        />

        {demo ? (
          <div className={styles.demo}>
            <p className={styles.demoTitle}>Demo logins</p>
            <p className={styles.demoCopy}>
              The admin is filled in: just press Log in. Or pick another view.
            </p>
            <div
              className={styles.demoRoles}
              role='group'
              aria-label='Log in as'
            >
              {ROLES.map(([r, label]) => (
                <button
                  key={r}
                  type='button'
                  className={`${styles.demoRole} ${role === r ? styles.demoRoleOn : ""}`}
                  aria-pressed={role === r}
                  onClick={() => pickRole(r)}
                >
                  {label}
                </button>
              ))}
            </div>
            <dl className={styles.demoList}>
              {ROLES.map(([r, label]) => (
                <div key={r} className={styles.demoRow}>
                  <dt>{label}</dt>
                  <dd>{demo[r]}</dd>
                </div>
              ))}
              <div className={styles.demoRow}>
                <dt>Password</dt>
                <dd>{demo.password}</dd>
              </div>
            </dl>
          </div>
        ) : null}

        <FormField
          id='email'
          register={register}
          errors={errors}
          label='Email'
          disabled={isPending}
          type='email'
          autoComplete='off'
        />

        <div className={styles.passwordGroup}>
          <FormField
            id='password'
            register={register}
            errors={errors}
            type='password'
            label='Password'
            disabled={isPending}
            eye
            autoComplete='new-password'
          />
          <Link href='/forgot-password' className={styles.forgot}>
            Forgot password?
          </Link>
        </div>

        {(error || urlError) && (
          <p
            className={`${styles.message} ${styles.messageError}`}
            role='alert'
          >
            {error || urlError}
          </p>
        )}
        {success && (
          <p
            className={`${styles.message} ${styles.messageSuccess}`}
            role='status'
          >
            {success}
          </p>
        )}

        <button type='submit' className={styles.submit} disabled={isPending}>
          {isPending ? "Logging in…" : "Log in"}
          <span className={styles.box} aria-hidden='true'>
            <Arrow className={styles.arrow} />
          </span>
        </button>
      </form>

      <p className={styles.switch}>
        New here?{" "}
        <Link href={`/register${nextQuery}`} className={styles.link}>
          Create an account
        </Link>
      </p>
    </div>
  );
}
