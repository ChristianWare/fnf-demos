// /book (Classic): the intro, laid out like the site's other page heroes.
// The label, the heading and the intro, then how booking works in three
// steps (request, we confirm, you pay by link), with the dispatch number
// for anything sooner than online booking allows.

import LayoutWrapper from "@/components/shared/LayoutWrapper";
import { BOOKING_LEAD_HOURS } from "@/lib/booking/rules";
import styles from "./BookingPageIntro.module.css";

const STEPS = [
  {
    title: "Tell us the trip",
    copy: "Pickup, drop-off, date, time and the vehicle. It takes about two minutes.",
  },
  {
    title: "Dispatch confirms",
    copy: "We check the route and the car, then confirm your final price.",
  },
  {
    title: "Pay by link",
    copy: "Your payment link comes with the confirmation. Nothing is charged before that.",
  },
];

export default function BookingPageIntro({
  phone,
  phoneTel,
}: {
  phone: string;
  phoneTel: string;
}) {
  return (
    <section className={styles.section} aria-labelledby='book-heading'>
      <LayoutWrapper paddingNone='paddingNone'>
        <div className={styles.content}>
          <span className={styles.tag}>Book online</span>
          <div className={styles.row}>
            <h1 id='book-heading' className={styles.heading}>
              Book your ride
            </h1>
            <p className={styles.intro}>
              Tell us where and when, choose a vehicle and see your estimate.
              Dispatch confirms the price before you pay anything.
            </p>
          </div>

          <ol className={styles.steps} aria-label='How booking works'>
            {STEPS.map((s, i) => (
              <li key={s.title} className={styles.step}>
                <span className={styles.stepNum}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={styles.stepTitle}>{s.title}</span>
                <span className={styles.stepCopy}>{s.copy}</span>
              </li>
            ))}
          </ol>

          <p className={styles.call}>
            Riding in the next {BOOKING_LEAD_HOURS} hours? Call dispatch on{" "}
            <a href={`tel:${phoneTel}`} className={styles.callLink}>
              {phone}
            </a>
            .
          </p>
        </div>
      </LayoutWrapper>
    </section>
  );
}
