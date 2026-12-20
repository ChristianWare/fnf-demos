"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import RosePill from "../RosePill/RosePill";
import styles from "./RoseHowItWorks.module.css";

/** Five steps, one word each. The photo beside them follows the step under
 *  the pointer (or the one tapped or tabbed to). */
const STEPS = [
  {
    word: "Quote",
    image: "/img3.webp",
    alt: "A black SUV in a white studio",
    focus: "50% 50%",
  },
  {
    word: "Book",
    image: "/img6.jpg",
    alt: "A man on his phone beside a black car",
    focus: "50% 30%",
  },
  {
    word: "Confirm",
    image: "/img9.jpg",
    alt: "A chauffeur's hand on the wheel, his watch showing the time",
    focus: "50% 50%",
  },
  {
    word: "Ride",
    image: "/img8.jpg",
    alt: "A rider with a coffee in the back of a car",
    focus: "45% 50%",
  },
  {
    word: "Arrive",
    image: "/img7.jpg",
    alt: "A traveler stepping out of a black car at the airport",
    focus: "60% 50%",
  },
] as const;

/** The three tilted strips under the steps: words and small round photos,
 *  sliding sideways (the middle one the other way). They slide one way
 *  while the page scrolls down and turn round when it scrolls up. */
const STRIPS = [
  {
    tone: "sky",
    items: [
      { word: "Airport transfers", image: "/img7.jpg" },
      { word: "Corporate travel", image: "/img8.jpg" },
    ],
  },
  {
    tone: "lilac",
    items: [
      { word: "Weddings", image: "/img10.jpg" },
      { word: "Nights out", image: "/img11.jpg" },
    ],
  },
  {
    tone: "coral",
    items: [
      { word: "Day trips", image: "/img2.png" },
      { word: "Group travel", image: "/vehicles/sprinter.jpg" },
    ],
  },
] as const;

const pad = (n: number) => String(n).padStart(2, "0");

/** Thin line drawings for the top corners: a car and a plane taking off. */
function CornerCar({ className }: { className: string }) {
  return (
    <svg viewBox='0 0 64 40' className={className} aria-hidden='true'>
      <path
        d='M10 31H6c-1.1 0-2-.9-2-2v-6.5c0-1.6 1.1-3 2.7-3.4l9.8-2.4 7.6-7.2c1.1-1 2.5-1.5 4-1.5h15.4c1.6 0 3.1.6 4.2 1.7l7.6 7.3 3.5 1c1.6.4 2.7 1.9 2.7 3.5V29c0 1.1-.9 2-2 2h-4'
        vectorEffect='non-scaling-stroke'
      />
      <path d='M42 31H22' vectorEffect='non-scaling-stroke' />
      <circle cx='16' cy='31' r='5.5' vectorEffect='non-scaling-stroke' />
      <circle cx='48' cy='31' r='5.5' vectorEffect='non-scaling-stroke' />
      <path
        d='M21 16.2l5.4-5.1c.6-.6 1.4-.9 2.2-.9H34v6zM37 16.2v-6h6.2c.8 0 1.6.3 2.2.9l5.3 5.1z'
        vectorEffect='non-scaling-stroke'
      />
      <path d='M28 21h3M45 21h3' vectorEffect='non-scaling-stroke' />
    </svg>
  );
}

function CornerPlane({ className }: { className: string }) {
  return (
    <svg viewBox='0 0 64 64' className={className} aria-hidden='true'>
      <g transform='rotate(40 32 30)'>
        <path
          d='M29 10a3 3 0 0 1 6 0v14l17 10v5l-17-5v11l5 4v4l-8-2.5-8 2.5v-4l5-4V34l-17 5v-5l17-10z'
          vectorEffect='non-scaling-stroke'
        />
      </g>
      <path
        d='M4 58c6-2 12-2 18 0M10 62c5-1.5 10-1.5 15 0'
        vectorEffect='non-scaling-stroke'
      />
    </svg>
  );
}

/**
 * The Rosé home page's "How it works": a dark section with the steps as
 * big serif words beside a tall rounded photo, then three tilted strips
 * of words and photos that scroll on their own.
 */
/** Seconds for a strip to slide one full set of its words. */
const LOOP_SECONDS = 48;
/** Which way each strip slides while the page scrolls down: 1 = left. */
const STRIP_WAY = [1, -1, 1];

export default function RoseHowItWorks() {
  const [active, setActive] = useState(0);
  const stripsRef = useRef<HTMLDivElement>(null);
  const trackRefs = useRef<(HTMLDivElement | null)[]>([]);

  // The strips slide on a clock, and the last scroll's direction decides
  // which way: down keeps them as they are, up turns every strip round.
  // Only while they're on screen, and not at all for "reduce motion".
  useEffect(() => {
    const box = stripsRef.current;
    const tracks = trackRefs.current;
    if (!box || tracks.some((t) => !t)) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let way = 1;
    let lastY = window.scrollY;
    let onScreen = false;
    let frame = 0;
    let last = 0;
    const offsets = tracks.map(() => 0);
    // Half a track is one full set of words (the track holds two).
    let halves = tracks.map((t) => t!.scrollWidth / 2);

    const tick = (now: number) => {
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
      last = now;
      tracks.forEach((t, i) => {
        const half = halves[i];
        if (!half) return;
        const speed = half / LOOP_SECONDS;
        let o = offsets[i] + speed * dt * way * STRIP_WAY[i];
        o = ((o % half) + half) % half;
        offsets[i] = o;
        t!.style.transform = `translate3d(${-o}px, 0, 0)`;
      });
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (frame || reduced.matches || !onScreen) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const onScroll = () => {
      const y = window.scrollY;
      if (y > lastY) way = 1;
      else if (y < lastY) way = -1;
      lastY = y;
    };
    const onResize = () => {
      halves = tracks.map((t) => t!.scrollWidth / 2);
    };
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    io.observe(box);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    const onMotion = () => (reduced.matches ? stop() : start());
    reduced.addEventListener("change", onMotion);
    return () => {
      stop();
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      reduced.removeEventListener("change", onMotion);
    };
  }, []);

  return (
    <section className={styles.section} aria-labelledby='rose-how-heading'>
      <CornerCar className={`${styles.corner} ${styles.cornerLeft}`} />
      <CornerPlane className={`${styles.corner} ${styles.cornerRight}`} />

      <LayoutWrapper>
        <div className={styles.top}>
          <RosePill text='How it works' tone='dark' />
          <h2 id='rose-how-heading' className={styles.heading}>
            Five steps to your ride
          </h2>
        </div>

        <div className={styles.body}>
          <div className={styles.photo}>
            {STEPS.map((s, i) => (
              <Image
                key={s.word}
                src={s.image}
                alt={i === active ? s.alt : ""}
                fill
                sizes='(max-width: 968px) 416px, (max-width: 1268px) 418px, 540px'
                className={`${styles.image} ${i === active ? styles.shown : ""}`}
                style={{ objectPosition: s.focus }}
              />
            ))}
          </div>

          <ol className={styles.steps}>
            {STEPS.map((s, i) => (
              <li key={s.word} className={styles.step}>
                <h3 className={styles.word}>
                  <button
                    type='button'
                    className={`${styles.stepButton} ${i === active ? styles.on : ""}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={i === active}
                  >
                    <span className={styles.number}>{pad(i + 1)}</span>
                    {s.word}
                  </button>
                </h3>
              </li>
            ))}
          </ol>
        </div>
      </LayoutWrapper>

      <div ref={stripsRef} className={styles.strips} aria-hidden='true'>
        {STRIPS.map((strip, n) => (
          <div
            key={strip.tone}
            className={`${styles.strip} ${styles[strip.tone]}`}
          >
            <div
              ref={(el) => {
                trackRefs.current[n] = el;
              }}
              className={styles.track}
            >
              {/* Four copies: half the track is one full set, so it loops */}
              {[0, 1, 2, 3].map((copy) =>
                strip.items.map((item) => (
                  <span key={`${copy}-${item.word}`} className={styles.item}>
                    <span className={styles.itemWord}>{item.word}</span>
                    <span className={styles.badge}>
                      <Image
                        src={item.image}
                        alt=''
                        fill
                        sizes='72px'
                        className={styles.badgeImage}
                      />
                    </span>
                  </span>
                )),
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
