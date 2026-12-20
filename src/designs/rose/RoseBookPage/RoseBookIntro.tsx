import { BOOKING_LEAD_HOURS } from "@/lib/booking/rules";
import RoseNav from "../RoseNav/RoseNav";
import RosePill from "../RosePill/RosePill";
import styles from "./RoseBook.module.css";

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

/**
 * The Rosé /book intro: the wine nav bar, the pill, heading and intro on
 * the left, and how booking works in a wine panel on the right, with the
 * dispatch number for anything sooner than online booking allows. The same
 * words as the Classic intro.
 */
export default function RoseBookIntro({
  phone,
  phoneTel,
}: {
  phone: string;
  phoneTel: string;
}) {
  return (
    <section className={styles.intro} aria-labelledby='book-heading'>
      <RoseNav solid />
      <div className={styles.introGrid}>
        <div className={styles.introText}>
          <RosePill text='Book online' />
          <h1 id='book-heading' className={styles.heading}>
            Book your ride
          </h1>
          <p className={styles.lead}>
            Tell us where and when, choose a vehicle and see your estimate.
            Dispatch confirms the price before you pay anything.
          </p>
        </div>

        <div className={styles.panel}>
          <p className={styles.panelTitle}>How booking works</p>
          <ol className={styles.steps}>
            {STEPS.map((s, i) => (
              <li key={s.title} className={styles.step}>
                <span className={styles.stepNum}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={styles.stepText}>
                  <span className={styles.stepTitle}>{s.title}</span>
                  <span className={styles.stepCopy}>{s.copy}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className={styles.call}>
            Riding in the next {BOOKING_LEAD_HOURS} hours? Call dispatch on{" "}
            <a href={`tel:${phoneTel}`}>{phone}</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
