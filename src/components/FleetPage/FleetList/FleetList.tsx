import Image from "next/image";
import Link from "next/link";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import Button from "@/components/shared/Button/Button";
import styles from "./FleetList.module.css";

export type FleetListVehicle = {
  slug: string;
  name: string;
  model: string;
  tag: string;
  /** "from $95/hr" from Admin → Vehicle Categories, or "" without one. */
  from: string;
  bestFor: string;
  minimum: string;
  seats: number;
  bags: number;
  feature: string;
  image: string;
};

const WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven"];

/* Small line icons for the chips */
function SeatIcon() {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true'>
      <circle cx='12' cy='7' r='3.5' />
      <path d='M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6' />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true'>
      <rect x='5' y='7' width='14' height='13' rx='2' />
      <path d='M9 7V4.5h6V7M9 11v5M15 11v5' />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true'>
      <path d='M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z' />
    </svg>
  );
}

export default function FleetList({
  vehicles: FLEET,
}: {
  vehicles: FleetListVehicle[];
}) {
  return (
    <section className={styles.section} aria-labelledby='fleet-list-heading'>
      <LayoutWrapper paddingNone='paddingNone'>
        {/* ── Heading row ── */}
        <div className={styles.layout}>
          <div className={styles.labelCol}>
            <span className={styles.tag}>The fleet</span>
          </div>
          <div className={styles.header}>
            <h2 id='fleet-list-heading' className={styles.heading}>
              {WORDS[FLEET.length] ?? FLEET.length} vehicles, one standard.
            </h2>
            <div className={styles.headerRight}>
              <p className={styles.intro}>
                Every car is late-model, detailed before each ride and driven by
                a professional chauffeur. Pick the size; the service stays the
                same.
              </p>
              <div className={styles.headerBtn}>
                <Button
                  href='/book'
                  text='Get a quote'
                  btnType='underlinedBlack'
                  arrow
                />
              </div>
            </div>
          </div>
        </div>

        {/* ── Cards ── */}
        <ul className={styles.grid}>
          {FLEET.map((v) => (
            <li key={v.slug}>
              <Link href={`/fleet/${v.slug}`} className={styles.card}>
                <span className={styles.imageWrap}>
                  <Image
                    src={v.image}
                    alt={`${v.name}: ${v.model}`}
                    fill
                    sizes='(max-width: 568px) 100vw, (max-width: 968px) 50vw, 33vw'
                    className={styles.image}
                  />
                  <span className={styles.badge}>{v.tag}</span>
                </span>

                <span className={styles.body}>
                  <span className={styles.titleRow}>
                    <span className={styles.name}>{v.name}</span>
                    {v.from && (
                      <span className={styles.price}>
                        <span className={styles.priceFrom}>From</span>{" "}
                        {v.from.replace(/^from /, "")}
                      </span>
                    )}
                  </span>
                  <span className={styles.model}>{v.model}</span>

                  <span className={styles.divider} aria-hidden='true' />

                  <span className={styles.facts}>
                    <span className={styles.fact}>
                      Best for: <strong>{v.bestFor}</strong>
                    </span>
                    <span className={styles.fact}>
                      Minimum: <strong>{v.minimum}</strong>
                    </span>
                  </span>

                  <span className={styles.chips}>
                    <span className={styles.chip}>
                      <SeatIcon />
                      {v.seats} seats
                    </span>
                    <span className={styles.chip}>
                      <BagIcon />
                      {v.bags} bags
                    </span>
                    <span className={styles.chip}>
                      <StarIcon />
                      {v.feature}
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </LayoutWrapper>
    </section>
  );
}
