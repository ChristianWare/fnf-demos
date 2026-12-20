"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./RoseServices.module.css";

export type ServiceSlide = {
  slug: string;
  title: string;
  /** "Flight tracking · 60 min free wait" */
  line: string;
  image: string;
  alt: string;
  /** Where the photo is cropped from, if not the center. */
  position?: string;
};

/** Each side card turns on its outer edge, which stays as tall as the
 *  middle card, while its inner edge swings back: a sharp fold toward the
 *  middle, like the reference. TURN is in degrees for each step out; OVER
 *  is how far over, in card widths, set so the gaps look even. */
const TURN = [0, 15, 25, 30];
const OVER = [0, 0.96, 1.82, 2.6];

const place = (d: number) => {
  const step = Math.min(Math.abs(d), OVER.length - 1);
  return {
    x: Math.sign(d) * OVER[step],
    turn: -Math.sign(d) * TURN[step],
    origin: d < 0 ? "0% 50%" : d > 0 ? "100% 50%" : "50% 50%",
  };
};

/** Distance from the active card, going the short way round. */
function offset(i: number, active: number, n: number) {
  const half = Math.floor(n / 2);
  return ((((i - active) % n) + n + half) % n) - half;
}

/**
 * The cards sit on a curve around the middle one, which is the only one that
 * opens its service page; a click on any other card brings it to the
 * middle. Arrows, dots and a swipe move it too, and it loops.
 */
export default function RoseServicesCarousel({
  slides,
}: {
  slides: ServiceSlide[];
}) {
  const n = slides.length;
  const [active, setActive] = useState(0);
  const startX = useRef<number | null>(null);
  // Set by a swipe, so the click that ends it doesn't also pick a card.
  const swiped = useRef(false);
  const go = (step: number) => setActive((a) => (a + step + n) % n);

  if (n === 0) return null;

  return (
    <div
      className={styles.carousel}
      role='region'
      aria-roledescription='carousel'
      aria-label='Our services'
    >
      <div
        className={styles.viewport}
        onPointerDown={(e) => {
          startX.current = e.clientX;
          swiped.current = false;
        }}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 40) {
            swiped.current = true;
            go(dx < 0 ? 1 : -1);
          }
        }}
        onPointerCancel={() => {
          startX.current = null;
        }}
      >
        {/* Holds the height: one card's size, never shown */}
        <div className={styles.sizer} aria-hidden='true' />

        {slides.map((s, i) => {
          const d = offset(i, active, n);
          const far = Math.abs(d) > 2;
          const p = place(d);
          const style = {
            "--x": p.x,
            "--turn": `${p.turn}deg`,
            transformOrigin: p.origin,
            zIndex: 10 - Math.abs(d),
            opacity: far ? 0 : 1,
          } as CSSProperties;

          return (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className={`${styles.slide} ${d === 0 ? styles.current : ""}`}
              style={style}
              aria-hidden={far || undefined}
              tabIndex={d === 0 ? 0 : -1}
              draggable={false}
              onClick={(e) => {
                if (swiped.current) {
                  e.preventDefault();
                  swiped.current = false;
                } else if (d !== 0) {
                  e.preventDefault();
                  setActive(i);
                }
              }}
            >
              <Image
                src={s.image}
                alt={s.alt}
                fill
                sizes='(max-width: 568px) 210px, (max-width: 968px) 240px, 272px'
                className={styles.image}
                style={s.position ? { objectPosition: s.position } : undefined}
                draggable={false}
              />
              <span className={styles.shade} aria-hidden='true' />
              <span className={styles.text}>
                <span className={styles.title}>{s.title}</span>
                <span className={styles.line}>{s.line}</span>
              </span>
            </Link>
          );
        })}
      </div>

      <p className={styles.live} aria-live='polite'>
        {slides[active].title}, {active + 1} of {n}
      </p>

      <div className={styles.controls}>
        <button
          type='button'
          className={styles.arrow}
          onClick={() => go(-1)}
          aria-label='Previous service'
        >
          <svg viewBox='0 0 24 24' aria-hidden='true'>
            <path d='M14.5 6l-6 6 6 6' />
          </svg>
        </button>
        <div className={styles.dots}>
          {slides.map((s, i) => (
            <button
              key={s.slug}
              type='button'
              className={`${styles.dot} ${i === active ? styles.dotOn : ""}`}
              onClick={() => setActive(i)}
              aria-label={`Show ${s.title}`}
              aria-current={i === active || undefined}
            />
          ))}
        </div>
        <button
          type='button'
          className={styles.arrow}
          onClick={() => go(1)}
          aria-label='Next service'
        >
          <svg viewBox='0 0 24 24' aria-hidden='true'>
            <path d='M9.5 6l6 6-6 6' />
          </svg>
        </button>
      </div>
    </div>
  );
}
