import Image from "next/image";
import Link from "next/link";
import RoseNav from "../RoseNav/RoseNav";
import RosePill from "../RosePill/RosePill";
import styles from "./RoseFleetPage.module.css";

type Shot = { src: string; size: "small" | "large" };

// Fleet photos, narrow and wide in turn.
const SHOTS: Shot[] = [
  { src: "/images/Suburban/pexels-a2pro-35004985.jpg", size: "small" },
  {
    src: "/images/Yukon/pexels-princess-2150885580-38093762.jpg",
    size: "large",
  },
  { src: "/vehicles/cadi.webp", size: "small" },
  {
    src: "/images/Sprinter/pexels-charlotteblackcarservice-36377063.jpg",
    size: "large",
  },
  { src: "/vehicles/limo.jpg", size: "small" },
  { src: "/vehicles/partyBus.jpg", size: "large" },
  { src: "/vehicles/sprinteriii.jpg", size: "small" },
  { src: "/vehicles/coach.jpeg", size: "large" },
];

/** Small flower between the vehicle names */
function Flower() {
  return (
    <svg viewBox='0 0 24 24' className={styles.flower} aria-hidden='true'>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
        <ellipse
          key={r}
          cx='12'
          cy='6'
          rx='2.6'
          ry='4.2'
          transform={`rotate(${r} 12 12)`}
        />
      ))}
    </svg>
  );
}

/**
 * The Rosé fleet page hero: the Classic fleet hero's content (heading,
 * "Book a ride", a moving strip of vehicle photos, then the vehicle names)
 * in Rosé dress: a wine panel, rounded photos and an italic name strip.
 */
export default function RoseFleetHero({ vehicles }: { vehicles: string[] }) {
  return (
    <section className={styles.hero} aria-labelledby='fleet-hero-heading'>
      <div className={styles.heroPanel}>
        <RoseNav />

        <div className={styles.heroContent}>
          <RosePill text='Our fleet' tone='dark' />
          <h1 id='fleet-hero-heading' className={styles.heroHeading}>
            Late-model, spotless and quiet. Every single ride.
          </h1>
          <Link href='/book' className={styles.heroButton}>
            Book a ride
          </Link>
        </div>

        {/* Moving photo strip */}
        <div className={styles.ticker} aria-hidden='true'>
          <div className={styles.tickerTrack}>
            {[0, 1].map((copy) => (
              <div className={styles.tickerSet} key={copy}>
                {SHOTS.map((s) => (
                  <div
                    key={s.src}
                    className={`${styles.shot} ${styles[s.size]}`}
                  >
                    <Image
                      src={s.src}
                      alt=''
                      fill
                      sizes='(max-width: 968px) 60vw, 40vw'
                      className={styles.shotImage}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Every vehicle by name */}
      <div className={styles.names}>
        <RosePill text='Choose your ride' />
        <div className={styles.namesMarquee} aria-hidden='true'>
          <div className={styles.namesTrack}>
            {[0, 1].map((copy) => (
              <div className={styles.namesGroup} key={copy}>
                {vehicles.map((v, i) => (
                  <span key={`${v}-${i}`} className={styles.name}>
                    {v}
                    <Flower />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
