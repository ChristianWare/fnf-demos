import Image from "next/image";
import Link from "next/link";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import { airportBookHref, airportPhoto, type Market } from "@/markets";
import RosePill from "../RosePill/RosePill";
import styles from "./RoseAirportsPage.module.css";

/**
 * The Rosé /airports cards: the airports the market drives every day, each
 * with its photo, code, name, two facts, a line of copy and "Book a
 * pickup" (opens the booking tool with that airport picked).
 */
export default function RoseAirportsServed({ market }: { market: Market }) {
  const four = market.airports.length === 4;
  return (
    <section className={styles.served} aria-labelledby='served-heading'>
      <LayoutWrapper>
        <div className={styles.sectionTop}>
          <div>
            <RosePill text='Airport car service' />
            <h2 id='served-heading' className={styles.sectionHeading}>
              The airports we drive every day.
            </h2>
          </div>
          <p className={styles.sectionIntro}>
            Flight tracking on every pickup, a chauffeur waiting when you land,
            and the price shown before you book.
          </p>
        </div>

        <ul className={`${styles.servedGrid} ${four ? styles.servedFour : ""}`}>
          {market.airports.map((a, i) => {
            const photo = airportPhoto(market, i);
            return (
              <li key={a.code} className={styles.servedCard}>
                <div className={styles.servedPhoto}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes='(max-width: 768px) 100vw, (max-width: 1268px) 50vw, 25vw'
                    className={styles.servedImage}
                  />
                  <span className={styles.servedCode}>{a.code}</span>
                </div>
                <div className={styles.servedBody}>
                  <h3 className={styles.servedName}>{a.shortName}</h3>
                  <p className={styles.servedFull}>{a.name}</p>
                  <ul className={styles.servedMeta}>
                    {a.meta.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                  <p className={styles.servedCopy}>{a.copy}</p>
                  <Link href={airportBookHref(a)} className={styles.plumButton}>
                    Book a pickup
                    <span className={styles.arrowCircle} aria-hidden='true'>
                      <svg viewBox='0 0 24 24'>
                        <path d='M5 12h14M13 6l6 6-6 6' />
                      </svg>
                    </span>
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </LayoutWrapper>
    </section>
  );
}
