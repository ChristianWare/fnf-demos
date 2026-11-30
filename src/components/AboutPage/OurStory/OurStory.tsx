import Image from "next/image";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import Button from "@/components/shared/Button/Button";
import CountUp from "@/components/shared/CountUp/CountUp";
import {
  AIRPORT_FREE_WAIT_MINUTES,
  BOOKING_LEAD_HOURS,
} from "@/lib/booking/rules";
import type { Market, Photo } from "@/markets";
import styles from "./OurStory.module.css";

/** Numbers the site itself can stand behind: the booking rules and the
 *  market's airports and areas. No made-up history. */
const numbers = (market: Market) => [
  {
    value: AIRPORT_FREE_WAIT_MINUTES,
    suffix: " min",
    separator: "",
    label: "Free wait after your flight lands",
  },
  {
    value: market.airports.length,
    suffix: "",
    separator: "",
    label: `${market.city} airports we drive to`,
  },
  {
    value: market.areas.length,
    suffix: "+",
    separator: "",
    label: `Areas across ${market.region}`,
  },
  {
    value: BOOKING_LEAD_HOURS,
    suffix: " hr",
    separator: "",
    label: "Book this far ahead, any time of day",
  },
];

/**
 * About page: the story. Heading left, story and button right, then the
 * numbers in rows beside a photo of the same height (the prospect's own
 * in a demo: getPhotos().story).
 */
export default function OurStory({
  market,
  brandName,
  basedIn,
  photo,
}: {
  market: Market;
  brandName: string;
  basedIn: string;
  photo: Photo;
}) {
  const NUMBERS = numbers(market);
  return (
    <section className={styles.section} aria-labelledby='story-heading'>
      <LayoutWrapper>
        {/* ── Heading + story ── */}
        <div className={styles.top}>
          <div className={styles.left}>
            <span className={styles.tag}>
              <svg
                className={styles.tagIcon}
                viewBox='0 0 16 16'
                aria-hidden='true'
              >
                <path
                  d='M8 0c.4 4.2 3.8 7.6 8 8-4.2.4-7.6 3.8-8 8-.4-4.2-3.8-7.6-8-8 4.2-.4 7.6-3.8 8-8Z'
                  fill='currentColor'
                />
              </svg>
              Based in {basedIn}
            </span>
            <h2 id='story-heading' className={`${styles.heading} h2`}>
              Built for <span className={styles.nowrap}>{market.city}©</span>
            </h2>
          </div>

          <div className={styles.right}>
            <p className={`${styles.copy} h6`}>
              What if a car service ran like a good airline crew? Early to every
              gate, a plan for every delay, and nobody left waiting at the curb
              at 4 a.m.
            </p>
            <p className={`${styles.copy} h6`}>
              That&apos;s the idea behind {brandName}: a locally owned
              chauffeured car service in {market.city}. We drive{" "}
              {market.copy.aboutDrive}, with chauffeurs who know{" "}
              {market.copy.chauffeursKnow}, and the price shown before you book.
            </p>
            <div className={styles.btn}>
              <Button
                href='/services'
                text='Explore services'
                btnType='blackBlock'
                arrow
              />
            </div>
          </div>
        </div>

        {/* ── Numbers + photo ── */}
        <div className={styles.bottom}>
          <h3 className={styles.srOnly}>By the numbers</h3>
          <ul className={styles.stats}>
            {NUMBERS.map((n) => (
              <li key={n.label} className={styles.stat}>
                <span className={styles.label}>{n.label}</span>
                <p className={styles.number}>
                  <CountUp
                    to={n.value}
                    duration={1.2}
                    separator={n.separator}
                    className={`${styles.count} h2`}
                  />
                  {n.suffix && (
                    <span className={`${styles.suffix} h2`}>{n.suffix}</span>
                  )}
                </p>
              </li>
            ))}
          </ul>

          <div className={styles.photo}>
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes='(max-width: 568px) 100vw, 50vw'
              className={styles.image}
            />
          </div>
        </div>
      </LayoutWrapper>
    </section>
  );
}
