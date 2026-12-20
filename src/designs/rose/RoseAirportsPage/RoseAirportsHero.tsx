import Image from "next/image";
import Link from "next/link";
import { AIRPORT_FREE_WAIT_MINUTES } from "@/lib/booking/rules";
import { VIDEOS } from "@/lib/videos";
import { countGroup, type StateAirportDirectory } from "@/lib/stateAirports";
import { airportBookHref, airportPhoto, type Market } from "@/markets";
import RoseNav from "../RoseNav/RoseNav";
import RosePill from "../RosePill/RosePill";
import styles from "./RoseAirportsPage.module.css";

/** The four figures along the bottom of the photo. With a state directory:
 *  the state's airports. Without one: the market's own. */
function facts(market: Market, dir: StateAirportDirectory | null) {
  const ours = market.airports.length;
  if (dir)
    return [
      {
        value: String(dir.airports.length),
        label: `Public airports in ${market.state}`,
      },
      {
        value: String(countGroup(dir, "commercial")),
        label: "With commercial service",
      },
      {
        value: String(countGroup(dir, "reliever")),
        label: "Private aviation relievers",
      },
      { value: String(ours), label: "We drive every day" },
    ];
  const count = (kind: string) =>
    market.airports.filter((a) => a.kind === kind).length;
  return [
    { value: String(ours), label: "Airports we drive every day" },
    { value: String(count("commercial")), label: "With airline service" },
    { value: String(count("private")), label: "Private aviation" },
    {
      value: `${AIRPORT_FREE_WAIT_MINUTES} min`,
      label: "Free wait after landing",
    },
  ];
}

/**
 * The Rosé /airports hero: a wine panel with the nav, the heading on the
 * left, the intro and buttons on the right, and the airports video
 * underneath with the airport counts along its bottom.
 */
export default function RoseAirportsHero({
  market,
  directory,
}: {
  market: Market;
  directory: StateAirportDirectory | null;
}) {
  const FACTS = facts(market, directory);
  const photo = airportPhoto(market, 0);
  const place = directory ? market.state : market.city;
  const hasPrivate = market.airports.some((a) => a.kind === "private");

  return (
    <section className={styles.hero} aria-labelledby='airports-hero-heading'>
      <div className={styles.heroPanel}>
        <RoseNav />

        <div className={styles.heroInner}>
          <div className={styles.heroTop}>
            <div>
              <RosePill
                text={`Airports in ${place}`}
                tone='dark'
                className={styles.heroPill}
              />
              {/* Two lines, set by the break */}
              <h1 id='airports-hero-heading' className={styles.heroHeading}>
                {place}
                <br />
                airports
              </h1>
            </div>

            <div className={styles.heroSide}>
              <p className={styles.heroCopy}>
                {directory
                  ? `Every public airport in ${market.state} in one place, with codes, categories and passenger numbers, starting with the ${market.airports.length} we drive to every day.`
                  : `The airports we drive to every day in ${market.region}, with flight tracking on every pickup and your first ${AIRPORT_FREE_WAIT_MINUTES} minutes after landing free.`}
              </p>
              <div className={styles.heroActions}>
                <Link
                  href={airportBookHref(market.airports[0])}
                  className={styles.pinkButton}
                >
                  Book an airport pickup
                </Link>
                {(directory || hasPrivate) && (
                  <Link
                    href={directory ? "#all-airports" : "#private-aviation"}
                    className={styles.lineButton}
                  >
                    {directory ? "See every airport" : "Private aviation"}
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className={styles.heroMediaWrap}>
            <div className={styles.heroMedia}>
              {/* The airport photo, under the airports video (the same one
                  as the Classic airports hero) until it plays */}
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                priority
                sizes='(max-width: 1340px) 100vw, 1300px'
                className={styles.heroImage}
              />
              <video
                className={styles.heroVideo}
                src={VIDEOS.airports.src}
                autoPlay
                muted
                loop
                playsInline
                preload='metadata'
                aria-hidden='true'
              />
              <div className={styles.heroShade} aria-hidden='true' />
            </div>
            <dl className={styles.heroFacts}>
              {FACTS.map((f) => (
                <div key={f.label} className={styles.heroFact}>
                  <dt className={styles.heroFactLabel}>{f.label}</dt>
                  <dd className={styles.heroFactValue}>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
