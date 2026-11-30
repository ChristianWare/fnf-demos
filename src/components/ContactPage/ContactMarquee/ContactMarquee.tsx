import type { Market } from "@/markets";
import styles from "./ContactMarquee.module.css";

/** The market's areas, scrolling under the contact form. */
export default function ContactMarquee({ market }: { market: Market }) {
  const CITIES = market.areas.map((a) => a.name);
  return (
    <section className={styles.section} aria-label='Areas we serve'>
      <div className={styles.trusted}>
        <span className={styles.tag}>
          Riding with us across {market.region}
        </span>
      </div>
      <div className={styles.marquee} aria-hidden='true'>
        <div className={styles.track}>
          {[0, 1].map((g) => (
            <div className={styles.group} key={g}>
              {CITIES.map((c) => (
                <span key={c} className={styles.city}>
                  {c}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
