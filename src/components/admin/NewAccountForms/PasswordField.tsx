"use client";

import { useState } from "react";
import styles from "./NewAccountForms.module.css";
import { passwordRequirements } from "@/schemas/RegisterSchema";

/** Password the admin sets and hands over, with Show and Suggest. */
export default function PasswordField({
  label = "Password",
  hint,
  required = true,
}: {
  label?: string;
  hint?: string;
  required?: boolean;
}) {
  const [value, setValue] = useState("");
  const [shown, setShown] = useState(false);

  const suggest = () => {
    // Easy to read out: no 0/O or 1/l/I.
    const lower = "abcdefghjkmnpqrstuvwxyz";
    const upper = "ABCDEFGHJKMNPQRSTUVWXYZ";
    const digits = "23456789";
    const rand = (set: string) => {
      const buf = new Uint32Array(1);
      crypto.getRandomValues(buf);
      return set[buf[0] % set.length];
    };
    let word = rand(upper);
    for (let i = 0; i < 7; i++) word += rand(lower);
    for (let i = 0; i < 3; i++) word += rand(digits);
    setValue(word);
    setShown(true);
  };

  return (
    <div className={styles.field}>
      <label htmlFor='new-account-password' className={styles.label}>
        {label}
      </label>
      <div className={styles.passwordRow}>
        <input
          id='new-account-password'
          name='password'
          type={shown ? "text" : "password"}
          className='inputBorder'
          autoComplete='new-password'
          minLength={passwordRequirements.minLength}
          required={required}
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button
          type='button'
          className={styles.smallBtn}
          onClick={() => setShown((s) => !s)}
        >
          {shown ? "Hide" : "Show"}
        </button>
        <button type='button' className={styles.smallBtn} onClick={suggest}>
          Suggest
        </button>
      </div>
      <span className='miniNote'>
        At least {passwordRequirements.minLength} characters, with a capital
        letter and a number.{hint ? ` ${hint}` : ""}
      </span>
    </div>
  );
}
