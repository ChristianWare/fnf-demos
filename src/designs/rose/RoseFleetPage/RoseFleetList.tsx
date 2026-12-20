import Image from "next/image";
import Link from "next/link";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import type { FleetListVehicle } from "@/components/FleetPage/FleetList/FleetList";
import RosePill from "../RosePill/RosePill";
import styles from "./RoseFleetPage.module.css";

const WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven"];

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

/**
 * The Rosé fleet list: the Classic list's content (count heading, intro,
 * "Get a quote", then a card per vehicle with its price, best-for,
 * minimum, seats, bags and a feature) in Rosé cards.
 */
export default function RoseFleetList({
  vehicles,
}: {
  vehicles: FleetListVehicle[];
}) {
  return (
    <section className={styles.list} aria-labelledby='fleet-list-heading'>
      <LayoutWrapper>
        <div className={styles.listInner}>
          <div className={styles.listHeader}>
            <div>
              <RosePill text='The fleet' />
              <h2 id='fleet-list-heading' className={styles.listHeading}>
                {WORDS[vehicles.length] ?? vehicles.length} vehicles, one
                standard.
              </h2>
            </div>
            <div className={styles.listRight}>
              <p className={styles.listIntro}>
                Every car is late-model, detailed before each ride and driven by
                a professional chauffeur. Pick the size; the service stays the
                same.
              </p>
              <Link href='/book' className={styles.quote}>
                Get a quote
                <span className={styles.quoteArrow} aria-hidden='true'>
                  <svg viewBox='0 0 24 24'>
                    <path d='M5 12h13M13 6l6 6-6 6' />
                  </svg>
                </span>
              </Link>
            </div>
          </div>

          <ul className={styles.cards}>
            {vehicles.map((v) => (
              <li key={v.slug}>
                <Link href={`/fleet/${v.slug}`} className={styles.card}>
                  <span className={styles.cardPhoto}>
                    <Image
                      src={v.image}
                      alt={`${v.name}: ${v.model}`}
                      fill
                      sizes='(max-width: 568px) 100vw, (max-width: 968px) 50vw, 33vw'
                      className={styles.cardImage}
                    />
                    <span className={styles.cardBadge}>{v.tag}</span>
                  </span>

                  <span className={styles.cardBody}>
                    <span className={styles.cardTitleRow}>
                      <span className={styles.cardName}>{v.name}</span>
                      {v.from && (
                        <span className={styles.cardPrice}>
                          From {v.from.replace(/^from /, "")}
                        </span>
                      )}
                    </span>
                    <span className={styles.cardModel}>{v.model}</span>

                    <span className={styles.cardFacts}>
                      <span>
                        Best for: <strong>{v.bestFor}</strong>
                      </span>
                      <span>
                        Minimum: <strong>{v.minimum}</strong>
                      </span>
                    </span>

                    <span className={styles.cardChips}>
                      <span className={styles.cardChip}>
                        <SeatIcon />
                        {v.seats} seats
                      </span>
                      <span className={styles.cardChip}>
                        <BagIcon />
                        {v.bags} bags
                      </span>
                      <span className={styles.cardChip}>
                        <StarIcon />
                        {v.feature}
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </LayoutWrapper>
    </section>
  );
}
