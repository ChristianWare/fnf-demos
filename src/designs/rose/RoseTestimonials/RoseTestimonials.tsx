import Link from "next/link";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import type { Market } from "@/markets";
import RosePill from "../RosePill/RosePill";
import styles from "./RoseTestimonials.module.css";

// Placeholders that hold the operator's real Google reviews, word for
// word, once they're pasted in (like the Classic testimonials). A preview
// never puts made-up words in a real business's riders' mouths.
const PLACEHOLDER =
  "[Review placeholder — shows the operator's real Google reviews]";

const SERVICES = ["Airport transfer", "Wedding", "Corporate account"];

function Stars() {
  return (
    <span className={styles.stars} role='img' aria-label='5 out of 5 stars'>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox='0 0 24 24' aria-hidden='true'>
          <path d='M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z' />
        </svg>
      ))}
    </span>
  );
}

/**
 * The Rosé home page's testimonials: three review cards, the middle one in
 * wine. They hold placeholders until the operator's own reviews go in.
 */
export default function RoseTestimonials({ market }: { market: Market }) {
  return (
    <section
      className={styles.section}
      aria-labelledby='rose-testimonials-heading'
    >
      <LayoutWrapper>
        <div className={styles.top}>
          <RosePill text='Testimonials' />
          <h2 id='rose-testimonials-heading' className={styles.heading}>
            What our riders say
          </h2>
          <p className={styles.intro}>
            Early flights, big days and busy offices across {market.region}.
          </p>
        </div>

        <ul className={styles.grid}>
          {SERVICES.map((service, i) => (
            <li
              key={service}
              className={`${styles.card} ${i === 1 ? styles.dark : ""}`}
            >
              <figure className={styles.figure}>
                <Stars />
                <blockquote className={styles.quote}>
                  <p>&ldquo;{PLACEHOLDER}&rdquo;</p>
                </blockquote>
                <figcaption className={styles.author}>
                  <span className={styles.avatar} aria-hidden='true'>
                    G
                  </span>
                  <span className={styles.who}>
                    <span className={styles.name}>Google review 0{i + 1}</span>
                    <span className={styles.role}>Rider, {market.city}</span>
                  </span>
                  <span className={styles.service}>{service}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div className={styles.more}>
          <Link href='/book' className={styles.book}>
            Book a ride
          </Link>
        </div>
      </LayoutWrapper>
    </section>
  );
}
