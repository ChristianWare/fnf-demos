"use client";

import { useEffect, useRef } from "react";
import type { Market } from "@/markets";
import RosePill from "../RosePill/RosePill";
import styles from "./RoseAboutPreRide.module.css";

// How the pinned section plays out, in screen heights of scrolling (the
// same as "What it finds" on the Fonts & Footers home page).
const ENTER = 0.55; // each card rising into place
const SPREAD = 0.6; // the stack sliding apart into a row
const HOLD = 0.25; // a short pause with the row in place

type Icon = "sparkle" | "snow" | "route";

const ICONS: Record<Icon, string[]> = {
  sparkle: [
    "M12 3c.5 4.4 2.6 6.5 7 7-4.4.5-6.5 2.6-7 7-.5-4.4-2.6-6.5-7-7 4.4-.5 6.5-2.6 7-7z",
    "M18.5 15.5c.2 1.6.9 2.3 2.5 2.5-1.6.2-2.3.9-2.5 2.5-.2-1.6-.9-2.3-2.5-2.5 1.6-.2 2.3-.9 2.5-2.5z",
  ],
  snow: [
    "M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9",
    "M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5",
  ],
  route: [
    "M6 18.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 9.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
    "M6 14.5V12a3 3 0 0 1 3-3h4a3 3 0 0 0 3-3",
  ],
};

// A laurel branch: leaves along the left side of a circle around the icon
// (the right one is its mirror). Angles in degrees, y pointing down.
const CX = 60;
const CY = 52;
const R = 40;
// Rounded, so the server's and the browser's numbers match exactly.
const round = (n: number) => Math.round(n * 100) / 100;
const at = (deg: number) => {
  const a = (deg * Math.PI) / 180;
  return { x: round(CX + R * Math.cos(a)), y: round(CY + R * Math.sin(a)) };
};
const LEAVES = [104, 121, 138, 155, 172, 189, 206, 223, 240].map((deg) => ({
  deg,
  ...at(deg),
}));
const STEM_FROM = at(96);
const STEM_TO = at(250);

/** A laurel wreath around the step's icon. */
function Wreath({ icon }: { icon: Icon }) {
  return (
    <svg viewBox='0 0 120 104' className={styles.wreath} aria-hidden='true'>
      {[false, true].map((mirror) => (
        <g
          key={String(mirror)}
          transform={mirror ? "translate(120 0) scale(-1 1)" : undefined}
        >
          <path
            d={`M${STEM_FROM.x} ${STEM_FROM.y}A${R} ${R} 0 0 1 ${STEM_TO.x} ${STEM_TO.y}`}
            className={styles.stem}
          />
          {LEAVES.map((l) => (
            <ellipse
              key={l.deg}
              cx={l.x}
              cy={l.y}
              rx='3.6'
              ry='8.4'
              transform={`rotate(${l.deg + 38} ${l.x} ${l.y})`}
              className={styles.leaf}
            />
          ))}
        </g>
      ))}
      <g transform='translate(43.2 35.2) scale(1.4)'>
        {ICONS[icon].map((d) => (
          <path key={d} d={d} className={styles.icon} />
        ))}
      </g>
    </svg>
  );
}

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

/**
 * The Rosé About pre-ride check: a wine section with three cards, one per
 * part of the check every car gets before every ride.
 *
 * It works like "What it finds" on the Fonts & Footers home page: on wide
 * screens the section pins for a few screens of scrolling. Each card rises
 * from the bottom and stops in the middle, stacking on the one before it.
 * Once all three are stacked they slide apart into a row, and then the page
 * carries on. At 968px and below, or with motion turned off, the cards sit
 * in a grid with no pinning.
 */
export default function RoseAboutPreRide({ market }: { market: Market }) {
  const wrapRef = useRef<HTMLElement>(null);

  const steps: {
    id: number;
    label: string;
    title: string;
    text: string;
    icon: Icon;
  }[] = [
    {
      id: 1,
      label: "Inside and out",
      title: "Detailed",
      text: "Every car is detailed inside and out before every ride, not once a week.",
      icon: "sparkle",
    },
    {
      id: 2,
      label: "Before you get in",
      title: "Cooled and stocked",
      text: "The cabin is cooled before you get in, with water and chargers in the back.",
      icon: "snow",
    },
    {
      id: 3,
      label: "Before we leave",
      title: "Route planned",
      text: `The route is planned around ${market.copy.planAround}.`,
      icon: "route",
    },
  ];
  const count = steps.length;

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const wide = window.matchMedia("(min-width: 969px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let pinned = false;
    let screen = 0;
    let raf = 0;
    const last = new Map<string, string>();

    const setVar = (name: string, value: string) => {
      if (last.get(name) === value) return;
      last.set(name, value);
      wrap.style.setProperty(name, value);
    };

    // Scroll position -> how far along each card is.
    const update = () => {
      if (!pinned) return;
      const scrolled = -wrap.getBoundingClientRect().top;
      for (let i = 0; i < count; i++) {
        const start = screen * ENTER * i;
        const p = clamp((scrolled - start) / (screen * ENTER));
        // 1 is fully below the screen, 0 is in place.
        setVar(`--y${i + 1}`, (1 - easeOut(p)).toFixed(4));
      }
      const spreadStart = screen * ENTER * count;
      const spread = clamp((scrolled - spreadStart) / (screen * SPREAD));
      setVar("--spread", easeInOut(spread).toFixed(4));

      // A card fades out as the next one lands on it, so the stack reads as
      // one card, and comes back as the row slides apart.
      for (let i = 0; i < count - 1; i++) {
        const nextStart = screen * ENTER * (i + 1);
        const next = clamp((scrolled - nextStart) / (screen * ENTER));
        const covered = clamp((1 - easeOut(next)) / 0.4);
        const back = clamp(spread * 3);
        setVar(`--o${i + 1}`, Math.max(covered, back).toFixed(4));
      }
    };

    const measure = () => {
      if (!wide.matches || reduced.matches) {
        pinned = false;
        delete wrap.dataset.pinned;
        wrap.style.height = "";
        return;
      }
      pinned = true;
      wrap.dataset.pinned = "true";
      screen = window.innerHeight;
      wrap.style.height = `${Math.round(
        screen * (1 + ENTER * count + SPREAD + HOLD),
      )}px`;
      last.clear();
      update();
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      update();
    };

    measure();

    // Tablet browsers change the screen height slightly as their address
    // bar shows and hides. Re-measuring for that would make the page jump,
    // so small height-only changes are ignored.
    let lastWidth = window.innerWidth;
    let lastHeight = window.innerHeight;
    const onResize = () => {
      const widthChanged = window.innerWidth !== lastWidth;
      const bigHeightChange = Math.abs(window.innerHeight - lastHeight) > 150;
      if (!widthChanged && !bigHeightChange) return;
      lastWidth = window.innerWidth;
      lastHeight = window.innerHeight;
      measure();
    };

    window.addEventListener("resize", onResize);
    wide.addEventListener("change", measure);
    reduced.addEventListener("change", measure);

    // Only do the work while the section is on (or near) the screen.
    const visible = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(raf);
        if (entry.isIntersecting) raf = requestAnimationFrame(tick);
      },
      { rootMargin: "200px 0px" },
    );
    visible.observe(wrap);

    return () => {
      visible.disconnect();
      window.removeEventListener("resize", onResize);
      wide.removeEventListener("change", measure);
      reduced.removeEventListener("change", measure);
      cancelAnimationFrame(raf);
    };
  }, [count]);

  return (
    <section
      ref={wrapRef}
      className={styles.container}
      aria-labelledby='about-preride-heading'
    >
      <div className={styles.stage}>
        <div className={styles.top}>
          <RosePill text='Before every ride' tone='dark' />
          <h2 id='about-preride-heading' className={styles.heading}>
            A pre-ride check on every car, every time
          </h2>
        </div>

        <ol className={styles.cards}>
          {steps.map((s) => (
            <li key={s.id} className={styles.card}>
              <span className={styles.label}>{s.label}</span>
              <Wreath icon={s.icon} />
              <div className={styles.cardBottom}>
                <h3 className={styles.title}>{s.title}</h3>
                <p className={styles.text}>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
