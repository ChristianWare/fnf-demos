"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import { useMarket } from "@/components/Providers/MarketProvider";
import { AIRPORT_FREE_WAIT_MINUTES } from "@/lib/booking/rules";
import type { Market, Photo } from "@/markets";
import styles from "./AboutIntro.module.css";

type Card = {
  value: string;
  unit: string;
  chip: string;
  lead: string;
  rest: string;
  href: string;
};

// Only what the booking system and the market can stand behind: no
// made-up ride counts or history for a real business.
const sideLeft = (market: Market): Card => ({
  value: String(market.airports.length),
  unit: "airports",
  chip: "Every day",
  lead: `Every airport across ${market.region}.`,
  rest: " Airport runs, client pickups, weddings and late nights, at the price shown when you book.",
  href: "/airports",
});

const MIDDLE: Card = {
  value: "24/7",
  unit: "booking",
  chip: "Day or night",
  lead: "A black car service you can book at any hour.",
  rest: " We track every flight and keep the price you see when you book.",
  href: "/about",
};

const SIDE_RIGHT: Card = {
  value: String(AIRPORT_FREE_WAIT_MINUTES),
  unit: "min free",
  chip: "Airport wait",
  lead: "Your flight is late? We wait, free.",
  rest: " The clock starts when you land, not when you were due.",
  href: "/services/airport-transfers",
};

function Stat({ card, big }: { card: Card; big?: boolean }) {
  return (
    <div className={styles.top}>
      <p className={styles.stat}>
        <span className={`${styles.value} ${big ? "h2" : "h2"}`}>
          {card.value}
        </span>
        <span className={styles.unit}>{card.unit}</span>
      </p>
      <span className={styles.chip}>{card.chip}</span>
    </div>
  );
}

function Copy({ card }: { card: Card }) {
  return (
    <Link href={card.href} className={styles.copy}>
      <span className={styles.lead}>{card.lead}</span>
      <span className={styles.rest}>{card.rest}</span>
    </Link>
  );
}

/** The middle card's round photo: the prospect's own in a demo
 *  (getPhotos().home), or the default. */
export default function AboutIntro({ photo }: { photo: Photo }) {
  const market = useMarket();
  const SIDE_LEFT = sideLeft(market);
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const middleRef = useRef<HTMLDivElement>(null);
  const sideRef = useRef<HTMLElement>(null);

  // The side cards keep their height and slide down as the cards scroll up
  // the screen: they start level with the top of the middle column (the
  // "Learn about us" bar) and end with their bottoms on the middle card's
  // bottom. Progress (0 → 1) goes into --slide, and the distance (middle
  // column height minus side card height) into --travel, measured so it
  // stays right if the text wraps.
  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    const middle = middleRef.current;
    const side = sideRef.current;
    if (!section || !grid || !middle || !side) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const travel = Math.max(0, middle.offsetHeight - side.offsetHeight);
      section.style.setProperty("--travel", `${travel}px`);
      if (reduced.matches) {
        section.style.setProperty("--slide", "1");
        return;
      }
      const { top, height } = grid.getBoundingClientRect();
      const H = window.innerHeight;
      // Starts once the cards' tops are 85% of the way down the screen,
      // and keeps going until the cards have scrolled off the top.
      const p = (H * 0.85 - top) / (H * 0.85 + height);
      section.style.setProperty("--slide", String(Math.min(1, Math.max(0, p))));
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby='about-intro-heading'
    >
      <LayoutWrapper paddingNone='paddingNone'>
        <div className={styles.header}>
          <span className={styles.tag}>About us</span>
          <h2 id='about-intro-heading' className={`${styles.heading} h4`}>
            A locally owned black car service in {market.city}. Book at any
            hour, we track your flight, and you pay the price you saw when you
            booked.
          </h2>
        </div>

        <div ref={gridRef} className={styles.grid}>
          {/* Middle column: the button and the card, which stay put */}
          <div ref={middleRef} className={styles.middle}>
            <Link href='/about' className={styles.bar}>
              <span className={styles.barText}>Learn about us</span>
              <span className={styles.barIcon} aria-hidden='true'>
                <svg viewBox='0 0 24 24'>
                  <path d='M5 12h14M13 6l6 6-6 6' />
                </svg>
              </span>
            </Link>

            <article className={`${styles.card} ${styles.cardMiddle}`}>
              <Stat card={MIDDLE} big />
              <div className={styles.oval}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes='(max-width: 968px) 40vw, 180px'
                  className={styles.ovalImg}
                />
              </div>
              <Copy card={MIDDLE} />
            </article>
          </div>

          <article
            ref={sideRef}
            className={`${styles.card} ${styles.cardLeft}`}
          >
            <Stat card={SIDE_LEFT} />
            <Copy card={SIDE_LEFT} />
          </article>

          <article className={`${styles.card} ${styles.cardRight}`}>
            <Stat card={SIDE_RIGHT} />
            <Copy card={SIDE_RIGHT} />
          </article>
        </div>
      </LayoutWrapper>
    </section>
  );
}
