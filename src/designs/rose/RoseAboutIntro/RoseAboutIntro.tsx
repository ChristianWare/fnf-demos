import Image from "next/image";
import Link from "next/link";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import { AIRPORT_FREE_WAIT_MINUTES } from "@/lib/booking/rules";
import type { Market, Photo } from "@/markets";
import styles from "./RoseAboutIntro.module.css";

type IconName = "clock" | "plane" | "pin" | "calendar" | "hourglass" | "map";

/** Thin line icons on a 24 grid; the stroke stays 1.5px at any size. */
const PATHS: Record<IconName, string[]> = {
  clock: ["M12 3a9 9 0 1 1 0 18a9 9 0 0 1 0-18z", "M12 7.5V12l3 2"],
  plane: [
    "M10.5 4.5a1.5 1.5 0 0 1 3 0V10l7 4v2l-7-2v4l2 1.5V21L12 20l-3.5 1v-1.5l2-1.5v-4l-7 2v-2l7-4z",
  ],
  pin: [
    "M12 21s-6.5-5.7-6.5-11a6.5 6.5 0 0 1 13 0c0 5.3-6.5 11-6.5 11z",
    "M12 7.8a2.2 2.2 0 1 1 0 4.4a2.2 2.2 0 0 1 0-4.4z",
  ],
  calendar: [
    "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
    "M3 10h18M8 3v4M16 3v4",
  ],
  hourglass: [
    "M6.5 3h11M6.5 21h11",
    "M8 3c0 4.5 4 5 4 9s-4 4.5-4 9M16 3c0 4.5-4 5-4 9s4 4.5 4 9",
  ],
  map: ["M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z", "M9 4v14M15 6v14"],
};

function Icon({ name, className }: { name: IconName; className: string }) {
  return (
    <svg
      viewBox='0 0 24 24'
      className={className}
      aria-hidden='true'
      focusable='false'
    >
      {PATHS[name].map((d) => (
        <path key={d} d={d} vectorEffect='non-scaling-stroke' />
      ))}
    </svg>
  );
}

/** The small flower on each side of the "About us" pill. */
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
      <circle cx='12' cy='12' r='2.4' className={styles.flowerMiddle} />
    </svg>
  );
}

type Stat = {
  value: string;
  unit?: string;
  title: string;
  text: string;
  icon: IconName;
};

// Only what the booking system and the market can stand behind: no
// made-up ride counts, ratings or years for a real business.
const statsFor = (market: Market): Stat[] => [
  {
    value: String(market.airports.length),
    title: market.airports.length === 1 ? "Airport" : "Airports",
    text: `Every airport across ${market.region}, with flight tracking.`,
    icon: "plane",
  },
  {
    value: "24/7",
    title: "Online booking",
    text: "Book at any hour and see your price before you pay.",
    icon: "calendar",
  },
  {
    value: String(AIRPORT_FREE_WAIT_MINUTES),
    unit: "min",
    title: "Free airport wait",
    text: "Flight running late? We wait. The clock starts when you land.",
    icon: "hourglass",
  },
  {
    value: String(market.areas.length),
    title: "Areas we serve",
    text: `Cities and neighborhoods across ${market.region}.`,
    icon: "map",
  },
];

/**
 * The Rosé home page's about intro, under the hero: the "About us" pill, a
 * big serif line, three small facts with icons, then two photos around a
 * plum "book now" card and four number cards.
 *
 * The left photo is the prospect's own in a demo (getPhotos().home); the
 * right one is the market's city photo.
 */
export default function RoseAboutIntro({
  market,
  photo,
}: {
  market: Market;
  photo: Photo;
}) {
  const facts: { icon: IconName; text: string }[] = [
    { icon: "clock", text: "Book online 24/7" },
    { icon: "plane", text: "Every flight tracked" },
    { icon: "pin", text: market.copy.serving },
  ];
  const stats = statsFor(market);

  return (
    <section className={styles.section} aria-labelledby='rose-about-heading'>
      <LayoutWrapper>
        <div className={styles.top}>
          <p className={styles.pill}>
            <Flower />
            <span>About us</span>
            <Flower />
          </p>
          <h2 id='rose-about-heading' className={styles.heading}>
            A locally owned black car service in {market.city}. Book at any
            hour, we track your flight, and you pay the price you saw when you
            booked.
          </h2>
          <ul className={styles.facts}>
            {facts.map((f) => (
              <li key={f.text} className={styles.fact}>
                <Icon name={f.icon} className={styles.factIcon} />
                <span className={styles.factText}>{f.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.bottom}>
          <div className={styles.row}>
            <div className={styles.photo}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes='(max-width: 568px) 100vw, (max-width: 968px) 32vw, 390px'
                className={styles.image}
              />
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardHeading}>Get your price in seconds</h3>
              <div className={styles.cardBottom}>
                <p className={styles.cardText}>
                  Choose your ride, your pickup and your time, and see the full
                  price before you book.
                </p>
                <Link href='/book' className={styles.button}>
                  Book now
                </Link>
              </div>
            </div>

            <div className={styles.photo}>
              <Image
                src={market.images.city.src}
                alt={market.images.city.alt}
                fill
                sizes='(max-width: 568px) 100vw, (max-width: 968px) 32vw, 390px'
                className={styles.image}
              />
            </div>
          </div>

          <ul className={styles.stats}>
            {stats.map((s) => (
              <li key={s.title} className={styles.stat}>
                <div className={styles.statTop}>
                  <p className={styles.value}>
                    {s.value}
                    {s.unit && <span className={styles.unit}>{s.unit}</span>}
                  </p>
                  <Icon name={s.icon} className={styles.statIcon} />
                </div>
                <h3 className={styles.statTitle}>{s.title}</h3>
                <p className={styles.statText}>{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </LayoutWrapper>
    </section>
  );
}
