"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import RosePill from "../RosePill/RosePill";
import styles from "./RoseHowItWorks.module.css";

/** Five steps, one word each. While the section is pinned, scrolling down
 *  moves through them and the photo beside them follows (tapping a step
 *  scrolls to it). */
const STEPS = [
  {
    word: "Quote",
    image: "/images/Suburban/pexels-gursher-gill-63702010-18633031.jpg",
    alt: "A black Suburban with its headlights on, facing the camera",
    focus: "50% 55%",
  },
  {
    word: "Book",
    image: "/images/Suburban/pexels-saif-allah-dawoud-576915631-37472076.jpg",
    alt: "A black Tahoe parked under bright lights",
    focus: "45% 50%",
  },
  {
    word: "Confirm",
    image: "/images/Suburban/pexels-charlotteblackcarservice-36377051.jpg",
    alt: "A chauffeur in a suit standing beside his black Suburban",
    focus: "74% 50%",
  },
  {
    word: "Ride",
    image: "/images/Suburban/pexels-a2pro-35342010.jpg",
    alt: "A black SUV on an open road under a grey sky",
    focus: "50% 50%",
  },
  {
    word: "Arrive",
    image: "/images/Sprinter/pexels-eddievaldes155-19871522.jpg",
    alt: "A black Sprinter van waiting at a building's entrance",
    focus: "50% 60%",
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
      {
        word: "Corporate travel",
        image: "/images/Sprinter/pexels-charlotteblackcarservice-36377060.jpg",
      },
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
      {
        word: "Day trips",
        image: "/images/Suburban/pexels-qasem-alqallaf-541520273-16586234.jpg",
      },
      {
        word: "Group travel",
        image: "/images/Sprinter/pexels-charlotteblackcarservice-36377071.jpg",
      },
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
 *
 * The photo and steps stay pinned in place while the page scrolls through
 * them: each step gets an equal stretch of scrolling, the photo changes
 * with it, and after the last one the page carries on as normal.
 */
/** Seconds for a strip to slide one full set of its words. */
const LOOP_SECONDS = 48;
/** Which way each strip slides while the page scrolls down: 1 = left. */
const STRIP_WAY = [1, -1, 1];

export default function RoseHowItWorks() {
  const [active, setActive] = useState(0);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const fillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const stripsRef = useRef<HTMLDivElement>(null);

  // How far through the pinned stretch the page is: picks the step, and
  // fills the line under it as you go.
  useEffect(() => {
    const box = scrollerRef.current;
    if (!box) return;
    let frame = 0;
    const n = STEPS.length;
    const update = () => {
      frame = 0;
      const rect = box.getBoundingClientRect();
      const span = box.offsetHeight - window.innerHeight;
      const done = span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : 0;
      const at = Math.min(n - 1, Math.floor(done * n));
      setActive(at);
      fillRefs.current.forEach((el, i) => {
        if (!el) return;
        const part = Math.min(1, Math.max(0, done * n - i));
        el.style.transform = `scaleX(${part})`;
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /** Tapping a step scrolls to the middle of its stretch. */
  const goTo = (i: number) => {
    const box = scrollerRef.current;
    if (!box) return setActive(i);
    const span = box.offsetHeight - window.innerHeight;
    const top = box.getBoundingClientRect().top + window.scrollY;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({
      top: top + (span * (i + 0.5)) / STEPS.length,
      behavior: reduced ? "auto" : "smooth",
    });
  };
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
            Five Steps to Your Ride
          </h2>
        </div>
      </LayoutWrapper>

      {/* Tall on purpose: the pinned part inside stays on screen while the
          page scrolls this far, one stretch per step. */}
      <div
        ref={scrollerRef}
        className={styles.scroller}
        style={{ ["--steps" as string]: STEPS.length }}
      >
        <div className={styles.pin}>
          <LayoutWrapper>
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
                        onClick={() => goTo(i)}
                        aria-current={i === active ? "step" : undefined}
                      >
                        <span className={styles.number}>{pad(i + 1)}</span>
                        {s.word}
                      </button>
                    </h3>
                    <span
                      ref={(el) => {
                        fillRefs.current[i] = el;
                      }}
                      className={styles.fill}
                      aria-hidden='true'
                    />
                  </li>
                ))}
              </ol>
            </div>
          </LayoutWrapper>
        </div>
      </div>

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
