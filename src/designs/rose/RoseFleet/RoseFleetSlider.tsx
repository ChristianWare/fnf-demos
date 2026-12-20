"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./RoseFleet.module.css";

export type FleetGroup = "all" | "cars" | "limos" | "groups";

export type FleetSlide = {
  slug: string;
  name: string;
  blurb: string;
  seats: number;
  bags: number;
  image: string;
  alt: string;
  /** "from $95/hr", or "" with no price set yet */
  from: string;
  group: Exclude<FleetGroup, "all">;
};

const FILTERS: { id: FleetGroup; label: string }[] = [
  { id: "all", label: "All vehicles" },
  { id: "cars", label: "Sedans & SUVs" },
  { id: "limos", label: "Limousines" },
  { id: "groups", label: "Group travel" },
];

/** How long a photo takes to slide across, in ms (matches the CSS). */
const SLIDE_MS = 600;

const wrap = (i: number, n: number) => ((i % n) + n) % n;

/** The vehicle in the middle when the page loads (and when "All vehicles"
 *  is picked again). */
const START_SLUG = "luxury-suv";

/** Where START_SLUG sits in the list, or the first vehicle without it. */
const startIndex = (list: FleetSlide[]) =>
  Math.max(
    0,
    list.findIndex((s) => s.slug === START_SLUG),
  );

function Arrow({ way }: { way: "prev" | "next" }) {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true'>
      <path d={way === "prev" ? "M14.5 6l-6 6 6 6" : "M9.5 6l6 6-6 6"} />
    </svg>
  );
}

/**
 * Three arches that stay put while the photos inside them slide: the
 * arrows bring the next vehicle in from the side you pressed, in all three
 * arches at once. The middle arch is sharp and carries the details; the
 * side ones are blurred.
 */
export default function RoseFleetSlider({ slides }: { slides: FleetSlide[] }) {
  const [filter, setFilter] = useState<FleetGroup>("all");
  const [active, setActive] = useState(startIndex(slides));
  const [leaving, setLeaving] = useState<number | null>(null);
  const [way, setWay] = useState<1 | -1>(1);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const list =
    filter === "all" ? slides : slides.filter((s) => s.group === filter);
  const n = list.length;

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  if (n === 0) return null;
  const current = list[wrap(active, n)];

  const go = (step: 1 | -1) => {
    if (n < 2) return;
    setLeaving(wrap(active, n));
    setWay(step);
    setActive((a) => wrap(a + step, n));
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setLeaving(null), SLIDE_MS);
  };

  const pick = (id: FleetGroup) => {
    if (id === filter) return;
    if (timer.current) clearTimeout(timer.current);
    setLeaving(null);
    setFilter(id);
    setActive(id === "all" ? startIndex(slides) : 0);
  };

  const slideIn = way === 1 ? styles.inFromRight : styles.inFromLeft;
  const slideOut = way === 1 ? styles.outToLeft : styles.outToRight;

  /** The photo layers for the arch `offset` places from the middle. */
  const layers = (offset: number) => {
    // With one vehicle the side arches stay empty.
    if (offset !== 0 && n < 2) return null;
    const now = list[wrap(active + offset, n)];
    const before = leaving === null ? null : list[wrap(leaving + offset, n)];
    return (
      <>
        {before && (
          <div key={`out-${leaving}`} className={`${styles.layer} ${slideOut}`}>
            <Image
              src={before.image}
              alt=''
              fill
              sizes='(max-width: 568px) 80vw, 676px'
              className={styles.car}
            />
          </div>
        )}
        <div
          key={`in-${filter}-${active}`}
          className={`${styles.layer} ${leaving === null ? "" : slideIn}`}
        >
          <Image
            src={now.image}
            alt={offset === 0 ? now.alt : ""}
            fill
            sizes='(max-width: 568px) 80vw, 676px'
            className={styles.car}
          />
        </div>
      </>
    );
  };

  return (
    <div className={styles.slider}>
      <div className={styles.filters} role='group' aria-label='Vehicle type'>
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type='button'
            className={`${styles.filter} ${f.id === filter ? styles.filterOn : ""}`}
            onClick={() => pick(f.id)}
            aria-pressed={f.id === filter}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className={styles.row}>
        <div className={`${styles.arch} ${styles.side}`} aria-hidden='true'>
          {layers(-1)}
        </div>

        <div className={styles.arch}>
          {layers(0)}

          <div className={styles.card}>
            <div key={`${filter}-${current.slug}`} className={styles.cardText}>
              <h3 className={styles.name}>
                <Link href={`/fleet/${current.slug}`}>{current.name}</Link>
              </h3>
              <p className={styles.blurb}>{current.blurb}</p>
              <p className={styles.meta}>
                <svg viewBox='0 0 24 24' aria-hidden='true'>
                  <path d='M12 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM5 20c.6-3.6 3.4-6 7-6s6.4 2.4 7 6' />
                </svg>
                Up to {current.seats} passengers · {current.bags} bags
              </p>
            </div>
            <div className={styles.actions}>
              {n > 1 && (
                <button
                  type='button'
                  className={`${styles.arrow} ${styles.prev}`}
                  onClick={() => go(-1)}
                  aria-label='Previous vehicle'
                >
                  <Arrow way='prev' />
                </button>
              )}
              <Link href='/book' className={styles.book}>
                {current.from ? `Book ${current.from}` : "Book now"}
              </Link>
              {n > 1 && (
                <button
                  type='button'
                  className={`${styles.arrow} ${styles.next}`}
                  onClick={() => go(1)}
                  aria-label='Next vehicle'
                >
                  <Arrow way='next' />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className={`${styles.arch} ${styles.side}`} aria-hidden='true'>
          {layers(1)}
        </div>
      </div>

      <p className={styles.live} aria-live='polite'>
        {current.name}, {wrap(active, n) + 1} of {n}
      </p>
    </div>
  );
}
