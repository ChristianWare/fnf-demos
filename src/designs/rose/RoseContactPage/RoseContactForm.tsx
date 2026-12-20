"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import toast from "react-hot-toast";
import { useMarket } from "@/components/Providers/MarketProvider";
import styles from "./RoseContact.module.css";

type Fields = {
  name: string;
  phone: string;
  email: string;
  groupSize: string;
  date: string;
  time: string;
  service: string;
  message: string;
};

const EMPTY: Fields = {
  name: "",
  phone: "",
  email: "",
  groupSize: "",
  date: "",
  time: "",
  service: "",
  message: "",
};

const TIMES = [
  "Early morning",
  "Morning",
  "Afternoon",
  "Evening",
  "Late night",
];
const GROUPS = ["1–3", "4–6", "7–14", "15+"];

/** (555) 555-5555 as you type */
function formatPhone(raw: string) {
  const d = raw.replace(/\D/g, "").slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

/**
 * The Rosé contact form. It posts to /api/contact like the Classic one,
 * which emails the office (Admin → Company Settings): the full name is
 * split into first and last, and the ride date and time go at the top of
 * the message. A success toast, and it clears.
 */
export default function RoseContactForm({ services }: { services: string[] }) {
  const market = useMarket();
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [sending, setSending] = useState(false);
  // Hidden field that only bots fill in.
  const [honeypot, setHoneypot] = useState("");

  const set =
    (key: keyof Fields) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      const v = key === "phone" ? formatPhone(e.target.value) : e.target.value;
      setFields((f) => ({ ...f, [key]: v }));
    };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;

    const parts = fields.name.trim().split(/\s+/);
    if (parts.length < 2) {
      toast.error("Please enter your first and last name.");
      return;
    }
    if (fields.phone.replace(/\D/g, "").length !== 10) {
      toast.error("Please enter a 10-digit phone number.");
      return;
    }

    const when = [
      fields.date && `Ride date: ${fields.date}`,
      fields.time && `Pickup time: ${fields.time}`,
    ].filter(Boolean);

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: parts.slice(0, -1).join(" "),
          lastName: parts[parts.length - 1],
          email: fields.email,
          phone: fields.phone,
          serviceNeeded: fields.service,
          groupSize: fields.groupSize,
          message: [...when, when.length ? "" : null, fields.message]
            .filter((l) => l !== null)
            .join("\n"),
          website: honeypot,
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      setFields(EMPTY);
      toast.success(
        `Thanks, ${parts[0]}! Your message is on its way. We'll be in touch soon.`,
      );
    } catch {
      toast.error("That didn't send. Please try again, or give us a call.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.honeypot} aria-hidden='true'>
        <input
          tabIndex={-1}
          autoComplete='off'
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <h2 className={styles.formTitle}>Tell us about your ride</h2>

      <div className={styles.fields}>
        <label className={styles.field}>
          <span className={styles.label}>Full name</span>
          <input
            className={styles.input}
            name='name'
            autoComplete='name'
            placeholder='First and last name'
            required
            value={fields.name}
            onChange={set("name")}
          />
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Phone</span>
          <input
            className={styles.input}
            type='tel'
            name='phone'
            autoComplete='tel'
            inputMode='tel'
            placeholder={`(${market.areaCode}) 555-0147`}
            required
            value={fields.phone}
            onChange={set("phone")}
          />
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Email</span>
          <input
            className={styles.input}
            type='email'
            name='email'
            autoComplete='email'
            placeholder='you@example.com'
            required
            value={fields.email}
            onChange={set("email")}
          />
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Passengers</span>
          <span className={styles.selectWrap}>
            <select
              className={styles.input}
              name='groupSize'
              value={fields.groupSize}
              onChange={set("groupSize")}
            >
              <option value=''>Select one…</option>
              {GROUPS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </span>
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Ride date</span>
          <input
            className={styles.input}
            type='date'
            name='date'
            value={fields.date}
            onChange={set("date")}
          />
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Pickup time</span>
          <span className={styles.selectWrap}>
            <select
              className={styles.input}
              name='time'
              value={fields.time}
              onChange={set("time")}
            >
              <option value=''>Select one…</option>
              {TIMES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </span>
        </label>

        <label className={`${styles.field} ${styles.full}`}>
          <span className={styles.label}>Service type</span>
          <span className={styles.selectWrap}>
            <select
              className={styles.input}
              name='service'
              value={fields.service}
              onChange={set("service")}
            >
              <option value=''>Select a service</option>
              {services.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
              <option value='Something else'>Something else</option>
            </select>
          </span>
        </label>

        <label className={`${styles.field} ${styles.full}`}>
          <span className={styles.label}>Tell us about your ride</span>
          <textarea
            className={`${styles.input} ${styles.textarea}`}
            name='message'
            placeholder='Pickup, drop-off, flight number, anything we should know'
            rows={5}
            required
            value={fields.message}
            onChange={set("message")}
          />
        </label>
      </div>

      <button type='submit' className={styles.submit} disabled={sending}>
        {sending ? "Sending…" : "Send message"}
      </button>
      <p className={styles.note}>
        For a ride today, call dispatch. It&apos;s the fastest way to reach us.
      </p>
    </form>
  );
}
