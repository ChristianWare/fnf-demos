import Image from "next/image";
import Link from "next/link";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import { andList, fboAirports, type Market } from "@/markets";
import RosePill from "../RosePill/RosePill";
import styles from "./RoseAirportsPage.module.css";

/**
 * The Rosé /airports private aviation band: a plum panel with a photo, the
 * pitch, three facts and two buttons.
 */
export default function RoseAirportsAviation({ market }: { market: Market }) {
  const fbos = fboAirports(market);
  const FACTS = [
    { label: "Tracking", value: "By tail number" },
    { label: "Meet", value: "FBO lobby or planeside" },
    { label: "Airports", value: andList(fbos.map((a) => a.code)) },
  ];

  return (
    <section
      id='private-aviation'
      className={styles.aviation}
      aria-labelledby='aviation-heading'
    >
      <LayoutWrapper>
        <div className={styles.aviationPanel}>
          <div className={styles.aviationPhoto}>
            <Image
              src='/img6.jpg'
              alt='Chauffeur on the phone beside a black car on the ramp'
              fill
              sizes='(max-width: 968px) 100vw, 45vw'
              className={styles.aviationImage}
            />
          </div>

          <div className={styles.aviationContent}>
            <div>
              <RosePill text='Private aviation' tone='dark' />
              {/* Two lines, set by the break */}
              <h2 id='aviation-heading' className={styles.aviationHeading}>
                Flying private?
                <br />
                We meet the jet.
              </h2>
            </div>
            <p className={styles.aviationCopy}>
              Give us your tail number when you book. We track the flight,
              confirm ramp access with the FBO, and meet you in the lobby or at
              the aircraft, for passengers and crew, at{" "}
              {andList(fbos.map((a) => a.shortName))}.
            </p>
            <dl className={styles.aviationFacts}>
              {FACTS.map((f) => (
                <div key={f.label} className={styles.aviationFact}>
                  <dt className={styles.aviationFactLabel}>{f.label}</dt>
                  <dd className={styles.aviationFactValue}>{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className={styles.aviationActions}>
              <Link
                href='/book?trip=from-airport'
                className={styles.pinkButton}
              >
                Book an FBO pickup
              </Link>
              <Link href='/contact' className={styles.lineButton}>
                Ask about a flight
              </Link>
            </div>
          </div>
        </div>
      </LayoutWrapper>
    </section>
  );
}
