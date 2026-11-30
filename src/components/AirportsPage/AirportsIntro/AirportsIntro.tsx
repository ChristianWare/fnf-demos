import Image from "next/image";
import Link from "next/link";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import Button from "@/components/shared/Button/Button";
import CountUp from "@/components/shared/CountUp/CountUp";
import { AIRPORT_FREE_WAIT_MINUTES } from "@/lib/booking/rules";
import { airportBookHref, airportPhoto, andList, type Market } from "@/markets";
import styles from "./AirportsIntro.module.css";

const WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven"];

/** The market's main airport, its airports and its private aviation, with
 *  a photo of each. */
function content(market: Market) {
  const [main] = market.airports;
  const privateIdx = market.airports.findIndex((a) => a.kind === "private");
  const privates = market.airports.filter((a) => a.kind === "private");
  const stats = [
    {
      label: `${main.shortName} · ${main.code}`,
      value: AIRPORT_FREE_WAIT_MINUTES,
      suffix: "\u00A0min",
      foot: "Free wait after landing, flight tracked",
    },
    {
      label: "Airports we cover",
      value: market.airports.length,
      suffix: "",
      foot: andList(market.airports.map((a) => a.code)),
    },
    ...(privates.length
      ? [
          {
            label: "Private aviation",
            value: privates.length,
            suffix: "\u00A0FBOs",
            foot: `Planeside at ${andList(privates.map((a) => a.shortName))}`,
          },
        ]
      : []),
  ];
  const images = [
    airportPhoto(market, 0),
    airportPhoto(market, 1),
    // The first private field, unless it's already one of the first two.
    airportPhoto(market, privateIdx >= 2 ? privateIdx : 2, 2),
  ];
  return { main, privates, stats, images };
}

export default function AirportsIntro({ market }: { market: Market }) {
  const { main, privates, stats: STATS, images: IMAGES } = content(market);
  const count = WORDS[market.airports.length] ?? String(market.airports.length);
  return (
    <section
      className={styles.section}
      aria-labelledby='airports-intro-heading'
    >
      <LayoutWrapper>
        <div className={styles.grid}>
          {/* ── Left: stays pinned while the photos scroll past ── */}
          <div className={styles.left}>
            <div className={styles.top}>
              <span className={styles.tag}>Where we pick up</span>
              <h2
                id='airports-intro-heading'
                className={`${styles.heading} h3`}
              >
                {count} airports, one standard. We know every curb, gate and
                private terminal in {market.region}, and we track your flight
                from wheels-up to the moment you&apos;re in the car.
              </h2>
              <div className={styles.btnContainer}>
                <Button
                  href='/book'
                  text='Book an airport ride'
                  btnType='mainBlack'
                  arrow
                />
              </div>
            </div>

            <ul className={styles.stats}>
              {STATS.map((s) => (
                <li key={s.label} className={styles.card}>
                  <div className={styles.cardInner}>
                    <span className={styles.cardLabel}>{s.label}</span>
                    <div className={styles.cardBottom}>
                      <span />
                      <p className={styles.number}>
                        <CountUp
                          to={s.value}
                          duration={1.2}
                          className={`${styles.count} h2`}
                        />
                        {s.suffix && (
                          <span className={styles.suffix}>{s.suffix}</span>
                        )}
                      </p>
                    </div>
                  </div>
                  <p className={styles.cardFoot}>{s.foot}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Right: photo stack ── */}
          <div className={styles.right}>
            {IMAGES.map((img, i) => (
              <div key={`${img.src}-${i}`} className={styles.imageWrap}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes='(max-width: 968px) 50vw, (max-width: 1268px) 240px, 440px'
                  className={styles.image}
                />
                {i === IMAGES.length - 1 && privates.length > 0 && (
                  <span className={styles.imageTag}>
                    {privates.map((a) => a.code).join(" · ")}
                  </span>
                )}
              </div>
            ))}

            <div className={styles.caption}>
              <div>
                <Link
                  href={airportBookHref(main)}
                  className={styles.captionTitle}
                >
                  {main.shortName} ({main.code})
                </Link>
                <p className={styles.captionSub}>
                  Curbside or inside · {AIRPORT_FREE_WAIT_MINUTES} min free wait
                </p>
              </div>
              <span className={styles.captionLocation}>{market.label}</span>
            </div>
          </div>
        </div>
      </LayoutWrapper>
    </section>
  );
}
