"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { usePlausible } from "next-plausible";
import type { BookingWidgetData } from "@/lib/booking/widgetData";
import styles from "./RoseHero.module.css";

// The key the booking wizard reads its head start from (the same one the
// Classic home widget writes; see BookWizard.tsx).
const BOOKING_PREFILL_KEY = "booking_prefill";

/** Today as YYYY-MM-DD in the visitor's own time zone. */
function today() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function Chevron() {
  return (
    <svg className={styles.chevron} viewBox='0 0 12 12' aria-hidden='true'>
      <path
        d='M3 4.5 6 7.5 9 4.5'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}

/**
 * The hero's booking bar: the service, the day and how many are riding.
 * "Get a quote" carries them to /book, which opens with them filled in.
 */
export default function RoseQuoteBar({
  serviceTypes,
  vehicles,
  source = "home:hero-rose",
}: {
  serviceTypes: BookingWidgetData["serviceTypes"];
  vehicles: BookingWidgetData["vehicles"];
  /** Where the visitor used it, for the analytics event. */
  source?: string;
}) {
  const router = useRouter();
  const plausible = usePlausible();
  const [serviceTypeId, setServiceTypeId] = useState(serviceTypes[0]?.id ?? "");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState(1);

  // Up to the biggest vehicle's seats.
  const seats = useMemo(() => {
    const most = Math.max(
      1,
      ...vehicles.filter((v) => v.active).map((v) => v.capacity),
    );
    return Array.from({ length: Math.min(most, 56) }, (_, i) => i + 1);
  }, [vehicles]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      sessionStorage.setItem(
        BOOKING_PREFILL_KEY,
        JSON.stringify({
          serviceTypeId: serviceTypeId || undefined,
          pickupAtDate: date || undefined,
          passengers,
        }),
      );
    } catch {
      // No sessionStorage: the booking page starts fresh.
    }
    plausible("Booking Widget", { props: { source } });
    router.push("/book");
  };

  return (
    <form className={styles.bar} onSubmit={submit}>
      <label className={styles.field}>
        <span className={styles.fieldLabel}>Service</span>
        <span className={styles.control}>
          <select
            className={styles.input}
            value={serviceTypeId}
            onChange={(e) => setServiceTypeId(e.target.value)}
          >
            {serviceTypes.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <Chevron />
        </span>
      </label>

      <span className={styles.divider} aria-hidden='true' />

      <label className={styles.field}>
        <span className={styles.fieldLabel}>Pickup date</span>
        <span className={styles.control}>
          <input
            type='date'
            className={`${styles.input} ${date ? "" : styles.empty}`}
            value={date}
            min={today()}
            onChange={(e) => setDate(e.target.value)}
          />
        </span>
      </label>

      <span className={styles.divider} aria-hidden='true' />

      <label className={styles.field}>
        <span className={styles.fieldLabel}>Passengers</span>
        <span className={styles.control}>
          <select
            className={styles.input}
            value={passengers}
            onChange={(e) => setPassengers(Number(e.target.value))}
          >
            {seats.map((n) => (
              <option key={n} value={n}>
                {n === 1 ? "One passenger" : `${n} passengers`}
              </option>
            ))}
          </select>
          <Chevron />
        </span>
      </label>

      <button type='submit' className={styles.submit}>
        Get a quote
      </button>
    </form>
  );
}
