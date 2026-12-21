"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import styles from "./NewAccountForms.module.css";
import { adminCreateCorporateAccount } from "../../../../actions/admin/createAccounts";
import PasswordField from "./PasswordField";
import { Field } from "./NewPersonForm";

export default function NewCorporateAccountForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        startTransition(async () => {
          const res = await adminCreateCorporateAccount(formData);
          if (!res.ok) {
            toast.error(res.error);
            return;
          }
          toast.success("Corporate account added");
          router.push(`/admin/corporate/${res.id}`);
          router.refresh();
        });
      }}
    >
      <fieldset className={styles.group} disabled={isPending}>
        <div className={styles.groupHead}>
          <h2 className='cardTitle h5'>Company</h2>
        </div>
        <div className={styles.grid2}>
          <Field label='Company name'>
            <input
              name='companyName'
              className='inputBorder'
              autoComplete='off'
              required
            />
          </Field>
          <Field label='Billing email' hint='Invoices go to this address.'>
            <input
              name='billingEmail'
              type='email'
              className='inputBorder'
              autoComplete='off'
              required
            />
          </Field>
        </div>
      </fieldset>

      <fieldset className={styles.group} disabled={isPending}>
        <div className={styles.groupHead}>
          <h2 className='cardTitle h5'>Main contact</h2>
          <p className='miniNote'>
            They sign in to the corporate dashboard to book rides and see
            invoices.
          </p>
        </div>
        <div className={styles.grid2}>
          <Field label='Full name'>
            <input
              name='contactName'
              className='inputBorder'
              autoComplete='off'
              required
            />
          </Field>
          <Field label='Job title (optional)'>
            <input
              name='title'
              className='inputBorder'
              autoComplete='off'
              placeholder='e.g. Office Manager'
            />
          </Field>
        </div>
        <div className={styles.grid2}>
          <Field label='Email'>
            <input
              name='contactEmail'
              type='email'
              className='inputBorder'
              autoComplete='off'
              required
            />
          </Field>
          <Field label='Phone (optional)'>
            <input
              name='phone'
              type='tel'
              className='inputBorder'
              autoComplete='off'
            />
          </Field>
        </div>
        <PasswordField
          required={false}
          hint='Share it with them. If this email already has an account, it is linked as it is and keeps its own password.'
        />
      </fieldset>

      <fieldset className={styles.group} disabled={isPending}>
        <div className={styles.groupHead}>
          <h2 className='cardTitle h5'>Billing</h2>
        </div>
        <div className={styles.grid2}>
          <Field label='Billing cycle'>
            <select
              name='billingCycle'
              className='selectBorder emptySmall'
              defaultValue='MONTHLY'
            >
              <option value='MONTHLY'>Monthly</option>
              <option value='WEEKLY'>Weekly</option>
              <option value='PER_RIDE'>Per ride</option>
            </select>
          </Field>
          <Field label='Payment method'>
            <select
              name='paymentMethod'
              className='selectBorder emptySmall'
              defaultValue='INVOICE'
            >
              <option value='INVOICE'>Invoice</option>
              <option value='CHECK'>Check</option>
              <option value='CARD_ON_FILE'>Card on file</option>
            </select>
          </Field>
        </div>
        <div className={styles.grid2}>
          <Field label='Payment terms'>
            <select
              name='paymentTerms'
              className='selectBorder emptySmall'
              defaultValue='NET_30'
            >
              <option value='NET_15'>NET 15</option>
              <option value='NET_30'>NET 30</option>
              <option value='NET_45'>NET 45</option>
              <option value='DUE_ON_RECEIPT'>Due on receipt</option>
            </select>
          </Field>
          <Field label='Discount % (optional)'>
            <input
              name='discountPercent'
              type='number'
              min='0'
              max='100'
              step='0.5'
              placeholder='e.g. 10'
              className='inputBorder'
            />
          </Field>
        </div>
        <div className={styles.grid2}>
          <Field label='Monthly spending limit ($, optional)'>
            <input
              name='monthlyLimit'
              type='number'
              min='0'
              step='100'
              placeholder='Leave blank for no limit'
              className='inputBorder'
            />
          </Field>
        </div>
        <Field label='Internal notes (optional)' hint='Only admins see these.'>
          <textarea
            name='internalNotes'
            className={`inputBorder ${styles.textarea}`}
          />
        </Field>
      </fieldset>

      <div className={styles.actions}>
        <button type='submit' className='primaryBtn' disabled={isPending}>
          {isPending ? "Creating..." : "Create corporate account"}
        </button>
      </div>
    </form>
  );
}
