"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import styles from "./NewAccountForms.module.css";
import { adminCreatePerson } from "../../../../actions/admin/createAccounts";
import PasswordField from "./PasswordField";
import { formatPhoneInput } from "@/lib/phone";

type Props = { kind: "user" | "driver" };

export default function NewPersonForm({ kind }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [roles, setRoles] = useState<string[]>(["USER"]);
  const isDriver = kind === "driver";

  const toggleRole = (role: string) =>
    setRoles((now) =>
      now.includes(role) ? now.filter((r) => r !== role) : [...now, role],
    );

  return (
    <form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        formData.set("kind", kind);
        if (!isDriver && roles.length === 0) {
          toast.error("Pick at least one role.");
          return;
        }

        startTransition(async () => {
          const res = await adminCreatePerson(formData);
          if (!res.ok) {
            toast.error(res.error);
            return;
          }
          toast.success(isDriver ? "Driver added" : "User added");
          const goDriver = isDriver || roles.includes("DRIVER");
          router.push(
            goDriver ? `/admin/drivers/${res.id}` : `/admin/users/${res.id}`,
          );
          router.refresh();
        });
      }}
    >
      <fieldset className={styles.group} disabled={isPending}>
        <div className={styles.groupHead}>
          <h2 className='cardTitle h5'>{isDriver ? "Driver" : "Person"}</h2>
        </div>

        <div className={styles.grid2}>
          <Field label='Full name'>
            <input
              name='name'
              className='inputBorder'
              autoComplete='off'
              required
            />
          </Field>
          <Field label='Phone (optional)'>
            <input
              name='phone'
              type='tel'
              inputMode='tel'
              className='inputBorder'
              autoComplete='off'
              placeholder='(602) 555-5555'
              pattern='\(\d{3}\) \d{3}-\d{4}'
              title='A 10-digit phone number, e.g. (602) 555-5555'
              onChange={(e) => {
                e.target.value = formatPhoneInput(e.target.value);
              }}
            />
          </Field>
        </div>

        <div className={styles.grid2}>
          <Field label='Email'>
            <input
              name='email'
              type='email'
              className='inputBorder'
              autoComplete='off'
              required
            />
          </Field>
          <PasswordField
            hint={`Share it with them. They sign in with this email and password straight away, and can change it from their profile.`}
          />
        </div>
      </fieldset>

      {isDriver ? (
        <fieldset className={styles.group} disabled={isPending}>
          <div className={styles.groupHead}>
            <h2 className='cardTitle h5'>Pay</h2>
            <p className='miniNote'>
              You can add their license, insurance and 1099 details on the next
              page.
            </p>
          </div>
          <div className={styles.grid2}>
            <Field
              label='Pay rate (% of the ride, optional)'
              hint="Their share of each ride's full price. Tips go to the driver in full."
            >
              <input
                name='payPercent'
                type='number'
                min='0'
                max='100'
                step='0.5'
                placeholder='e.g. 60'
                className='inputBorder'
              />
            </Field>
            <div className={styles.field}>
              <span className={styles.label}>Paid per ride</span>
              <label className={styles.check}>
                <input type='checkbox' name='paidPerRide' defaultChecked />
                Fill in their pay on each completed ride
              </label>
              <div className='miniNote'>
                Turn this off for owners and salaried drivers.
              </div>
            </div>
          </div>
        </fieldset>
      ) : (
        <fieldset className={styles.group} disabled={isPending}>
          <div className={styles.groupHead}>
            <h2 className='cardTitle h5'>Roles</h2>
            <p className='miniNote'>
              Corporate access comes from a corporate account: add one on the
              Corporate accounts page.
            </p>
          </div>
          <div className={styles.checks}>
            {[
              { value: "USER", label: "Rider" },
              { value: "DRIVER", label: "Driver" },
              { value: "ADMIN", label: "Admin" },
            ].map((r) => (
              <label key={r.value} className={styles.check}>
                <input
                  type='checkbox'
                  name='roles'
                  value={r.value}
                  checked={roles.includes(r.value)}
                  onChange={() => toggleRole(r.value)}
                />
                {r.label}
              </label>
            ))}
          </div>
          {roles.includes("ADMIN") ? (
            <div className='miniNote'>
              Admins can see and change everything in this dashboard.
            </div>
          ) : null}
        </fieldset>
      )}

      <div className={styles.actions}>
        <button type='submit' className='primaryBtn' disabled={isPending}>
          {isPending
            ? "Creating..."
            : isDriver
              ? "Create driver"
              : "Create user"}
        </button>
      </div>
    </form>
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={styles.field}>
      <span className={styles.label}>{label}</span>
      {children}
      {hint ? <span className='miniNote'>{hint}</span> : null}
    </label>
  );
}
