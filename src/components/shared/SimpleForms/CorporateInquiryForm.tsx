"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { submitCorporateInquiry } from "../../../../actions/corporate/submitCorporateInquiry";
import styles from "./CorporateInquiryForm.module.css";
import { formatPhoneInput } from "@/lib/phone";

type Values = {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  estimatedMonthlyRides: string;
  message: string;
};

/**
 * Creates a CorporateInquiry the admin reviews under Admin → Corporate →
 * Inquiries. On approval the contact is invited to the corporate portal.
 */
export default function CorporateInquiryForm() {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>();
  const phoneField = register("phone");

  const onSubmit: SubmitHandler<Values> = async (values) => {
    setStatus("idle");
    setServerError(null);
    try {
      const result = await submitCorporateInquiry(values);
      if (
        result &&
        typeof result === "object" &&
        "error" in result &&
        result.error
      ) {
        setServerError(String(result.error));
        setStatus("error");
        return;
      }
      setStatus("sent");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className={styles.fields}>
        <label className={styles.field}>
          <span className={styles.label}>Company</span>
          <input
            className={`${styles.input} ${errors.companyName ? styles.bad : ""}`}
            autoComplete='organization'
            {...register("companyName", { required: true })}
          />
          {errors.companyName && <span className={styles.error}>Required</span>}
        </label>
        <label className={styles.field}>
          <span className={styles.label}>Your name</span>
          <input
            className={`${styles.input} ${errors.contactName ? styles.bad : ""}`}
            autoComplete='name'
            {...register("contactName", { required: true })}
          />
          {errors.contactName && <span className={styles.error}>Required</span>}
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Work email</span>
          <input
            type='email'
            className={`${styles.input} ${errors.email ? styles.bad : ""}`}
            autoComplete='email'
            {...register("email", { required: true })}
          />
          {errors.email && <span className={styles.error}>Required</span>}
        </label>
        <label className={styles.field}>
          <span className={styles.label}>Phone</span>
          <input
            type='tel'
            className={styles.input}
            autoComplete='tel'
            {...phoneField}
            onChange={(e) => {
              e.target.value = formatPhoneInput(e.target.value);
              phoneField.onChange(e);
            }}
          />
        </label>

        <label className={`${styles.field} ${styles.full}`}>
          <span className={styles.label}>Rides a month, about</span>
          <select
            className={`${styles.input} ${errors.estimatedMonthlyRides ? styles.bad : ""}`}
            {...register("estimatedMonthlyRides", { required: true })}
          >
            <option value=''>Select…</option>
            <option value='1-5'>1–5</option>
            <option value='6-20'>6–20</option>
            <option value='21-50'>21–50</option>
            <option value='50+'>50+</option>
          </select>
          {errors.estimatedMonthlyRides && (
            <span className={styles.error}>Required</span>
          )}
        </label>

        <label className={`${styles.field} ${styles.full}`}>
          <span className={styles.label}>Tell us about your travel</span>
          <textarea
            className={`${styles.input} ${styles.textarea} ${errors.message ? styles.bad : ""}`}
            placeholder='Airport pickups for visiting clients, a conference in the spring, rides for our executives…'
            {...register("message", { required: true })}
          />
          {errors.message && <span className={styles.error}>Required</span>}
        </label>
      </div>

      <button className={styles.submit} type='submit' disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : "Request a corporate account"}
      </button>

      {status === "sent" && (
        <p className={styles.sent} role='status'>
          Thanks. We&apos;ll review your request and follow up by email.
        </p>
      )}
      {status === "error" && (
        <p className={styles.error} role='alert'>
          {serverError ??
            "Something went wrong. Please try again or contact us."}
        </p>
      )}
    </form>
  );
}
