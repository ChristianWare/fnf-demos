import { cloudinaryPoster, cloudinaryVideo } from "@/lib/videos";
import type { Market } from "@/markets";
import styles from "./PreRideCheck.module.css";

/**
 * About page: a full-width film (the market's home hero video) with one
 * line about how every ride is prepared, and a review card in the corner
 * that holds one of the operator's real reviews once it's pasted in.
 */
export default function PreRideCheck({ market }: { market: Market }) {
  return (
    <section className={styles.section} aria-labelledby='preride-heading'>
      <div className={styles.frame}>
        <video
          className={styles.video}
          src={cloudinaryVideo(market.video)}
          poster={cloudinaryPoster(market.video)}
          autoPlay
          muted
          loop
          playsInline
          preload='metadata'
          aria-hidden='true'
        />
        <div className={styles.overlay} aria-hidden='true' />

        <div className={styles.content}>
          <h2 id='preride-heading' className={`${styles.heading} h4`}>
            Just like a flight crew runs a pre-flight check, every car gets one
            before every ride: detailed inside and out, cabin cooled, water and
            chargers in the back, and the route planned around traffic.
          </h2>

          <figure className={styles.quote}>
            <blockquote className={styles.quoteText}>
              <p>
                [Review placeholder — shows one of the operator&apos;s real
                Google reviews]
              </p>
            </blockquote>
            <figcaption className={styles.person}>
              <span className={styles.avatar} aria-hidden='true'>
                G
              </span>
              <span className={styles.personText}>
                <span className={styles.name}>Rider name</span>
                <span className={styles.place}>{market.label}</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
