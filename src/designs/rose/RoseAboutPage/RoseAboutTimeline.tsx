"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import RosePill from "../RosePill/RosePill";
import type { Milestone } from "./aboutContent";
import styles from "./RoseAboutTimeline.module.css";

/**
 * The Rosé About timeline (like the Silver State one): heading and intro on
 * the left, pinned while the milestones scroll past on the right. The line
 * down the list fills in as you scroll, and each dot turns magenta once the
 * line reaches it; the last stop is a flag. With reduced motion the line
 * is simply full.
 *
 * The milestones come from the fleet (aboutContent.ts). The years are the
 * operator's to fill in.
 */
export default function RoseAboutTimeline({ items }: { items: Milestone[] }) {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const rows = Array.from(
      list.querySelectorAll<HTMLElement>("[data-milestone]"),
    );
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const rail = list.getBoundingClientRect();
      // The line fills down to 60% of the way down the screen.
      const point = window.innerHeight * 0.6;
      const fill = reduced.matches
        ? rail.height
        : Math.min(rail.height, Math.max(0, point - rail.top));
      list.style.setProperty("--fill", `${fill}px`);
      for (const row of rows) {
        const dot = row.getBoundingClientRect().top + 12;
        row.dataset.reached = String(reduced.matches || dot - rail.top <= fill);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    reduced.addEventListener("change", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reduced.removeEventListener("change", onScroll);
    };
  }, []);

  return (
    <section
      className={styles.section}
      aria-labelledby='about-timeline-heading'
    >
      <LayoutWrapper>
        <div className={styles.grid}>
          <div className={styles.left}>
            <RosePill text='Our timeline' />
            {/* Two lines, set by the break */}
            <h2 id='about-timeline-heading' className={styles.heading}>
              From one car
              <br />
              to a fleet
            </h2>
            <p className={styles.intro}>
              Every vehicle we added answered something riders kept asking for.
              Here&apos;s how it happened, one step at a time.
            </p>
            <Link href='/fleet' className={styles.button}>
              See the fleet
              <span className={styles.arrow} aria-hidden='true'>
                <svg viewBox='0 0 24 24'>
                  <path d='M5 12h14M13 6l6 6-6 6' />
                </svg>
              </span>
            </Link>
          </div>

          <div ref={listRef} className={styles.list}>
            <span className={styles.rail} aria-hidden='true' />
            <span className={styles.railFill} aria-hidden='true' />
            <ol className={styles.items}>
              {items.map((m, i) => {
                const last = i === items.length - 1;
                return (
                  <li
                    key={m.title}
                    data-milestone=''
                    data-reached='false'
                    className={`${styles.item} ${last ? styles.itemLast : ""}`}
                  >
                    <span className={styles.year}>{m.year}</span>
                    <span className={styles.marker} aria-hidden='true'>
                      {last ? (
                        <span className={styles.flag}>
                          <span className={styles.flagPole} />
                          <span className={styles.flagCloth} />
                          <span className={styles.flagBase} />
                        </span>
                      ) : (
                        <span className={styles.dot} />
                      )}
                    </span>
                    <div className={styles.body}>
                      <h3 className={styles.title}>{m.title}</h3>
                      <p className={styles.copy}>{m.copy}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </LayoutWrapper>
    </section>
  );
}
