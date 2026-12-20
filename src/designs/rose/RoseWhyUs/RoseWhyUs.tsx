"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { useMarket } from "@/components/Providers/MarketProvider";
import { AIRPORT_FREE_WAIT_MINUTES } from "@/lib/booking/rules";
import { VIDEOS } from "@/lib/videos";
import RosePill from "../RosePill/RosePill";
import styles from "./RoseWhyUs.module.css";

type Reason = { title: string; text: string; image: string; alt: string };

/** How long each reason shows before the next, in seconds (the bar's
 *  fill takes the same time; see --step in the CSS). */
const STEP_SECONDS = 6;

/**
 * The Rosé home page's "Why choose us": a video on the left; on the right
 * a dark panel that goes through four reasons on its own, one at a time,
 * with a bar for each. Every reason is something the booking system
 * itself guarantees. The button on the video pauses both.
 */
export default function RoseWhyUs() {
  const market = useMarket();
  const reasons: Reason[] = [
    {
      title: "The price, up front",
      text: "You see the full price before you book, and that's what you pay. No surge pricing, ever.",
      image: "/img8.jpg",
      alt: "A rider with a coffee in the back of a car",
    },
    {
      title: "We watch your flight",
      text: `Landing early or running late, we track every flight. Your first ${AIRPORT_FREE_WAIT_MINUTES} minutes of waiting are free.`,
      image: "/img7.jpg",
      alt: "A traveler stepping out of a black car at the airport",
    },
    {
      title: "Book at any hour",
      text: "Book online day or night, and keep every trip and receipt in your account for next time.",
      image: "/img6.jpg",
      alt: "A man on his phone beside a black car",
    },
    {
      title: "Chauffeurs who know the city",
      text: `Professional chauffeurs who know ${market.copy.chauffeursKnow}.`,
      image: "/images/other/aboutHero.jpg",
      alt: "A chauffeur holding the door of a black SUV",
    },
  ];

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const onScreen = useRef(false);

  // "Reduce motion": start paused.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      setPaused(true);
  }, []);

  // The video plays only while the section is on screen and not paused.
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;
    const sync = () => {
      if (onScreen.current && !paused) video.play().catch(() => {});
      else video.pause();
    };
    const io = new IntersectionObserver(([entry]) => {
      onScreen.current = entry.isIntersecting;
      sync();
    });
    io.observe(section);
    sync();
    return () => io.disconnect();
  }, [paused]);

  const r = reasons[active];

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      style={{ "--step": `${STEP_SECONDS}s` } as CSSProperties}
      aria-labelledby='rose-why-heading'
    >
      <div className={styles.media}>
        <video
          ref={videoRef}
          className={styles.video}
          src={VIDEOS.whyChooseUs.src}
          poster={VIDEOS.whyChooseUs.poster}
          muted
          loop
          playsInline
          preload='metadata'
          aria-hidden='true'
        />
        <button
          type='button'
          className={styles.pause}
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play" : "Pause"}
        >
          {paused ? (
            <svg viewBox='0 0 24 24' aria-hidden='true'>
              <path d='M8 5.5v13l10.5-6.5z' className={styles.fill} />
            </svg>
          ) : (
            <svg viewBox='0 0 24 24' aria-hidden='true'>
              <rect x='7' y='5.5' width='3.2' height='13' rx='1' />
              <rect x='13.8' y='5.5' width='3.2' height='13' rx='1' />
            </svg>
          )}
        </button>
      </div>

      <div className={styles.panel}>
        <div className={styles.frame}>
          <RosePill text='Why us' tone='dark' />
          <h2 id='rose-why-heading' className={styles.heading}>
            Why riders choose us
          </h2>

          <div key={active} className={styles.reason}>
            <div className={styles.diamond}>
              <div className={styles.diamondInner}>
                <Image
                  src={r.image}
                  alt={r.alt}
                  fill
                  sizes='160px'
                  className={styles.diamondImage}
                />
              </div>
            </div>
            <h3 className={styles.title}>{r.title}</h3>
            <p className={styles.text}>{r.text}</p>
          </div>

          <div className={styles.bars}>
            {reasons.map((x, i) => (
              <button
                key={x.title}
                type='button'
                className={`${styles.bar} ${i < active ? styles.done : ""}`}
                onClick={() => setActive(i)}
                aria-label={x.title}
                aria-current={i === active || undefined}
              >
                {i === active && (
                  <span
                    key={active}
                    className={styles.fillBar}
                    style={{
                      animationPlayState: paused ? "paused" : "running",
                    }}
                    onAnimationEnd={() =>
                      setActive((a) => (a + 1) % reasons.length)
                    }
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
