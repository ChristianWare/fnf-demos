"use client";

import { useState } from "react";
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
 *  scrolling sideways (the middle one the other way). */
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
export default function RoseHowItWorks() {
  const [active, setActive] = useState(0);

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

      <div className={styles.strips} aria-hidden='true'>
        {STRIPS.map((strip, n) => (
          <div
            key={strip.tone}
            className={`${styles.strip} ${styles[strip.tone]}`}
          >
            <div className={`${styles.track} ${n === 1 ? styles.reverse : ""}`}>
              {/* Four copies: the track slides by half, so it loops */}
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
