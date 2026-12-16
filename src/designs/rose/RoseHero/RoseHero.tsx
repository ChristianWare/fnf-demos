"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { BookingWidgetData } from "@/lib/booking/widgetData";
import { cloudinaryPoster, cloudinaryVideo } from "@/lib/videos";
import type { Market } from "@/markets";
import RoseNav from "../RoseNav/RoseNav";
import RoseQuoteBar from "./RoseQuoteBar";
import styles from "./RoseHero.module.css";

/** The four photos that join the video at the end of the scroll. Stand-ins
 *  until Rosé has its own. */
const SIDES = [
  {
    key: "lt",
    src: "/img7.jpg",
    alt: "A rider stepping out of a black SUV at the airport",
    focus: "50% 40%",
  },
  {
    key: "lb",
    src: "/img10.jpg",
    alt: "A bride with her bouquet in the back of a black car",
    focus: "50% 30%",
  },
  {
    key: "rt",
    src: "/img11.jpg",
    alt: "A rider laughing in the back seat at night",
    focus: "50% 35%",
  },
  {
    key: "rb",
    src: "/images/other/aboutHeroiii.png",
    alt: "A black SUV waiting at a hotel entrance",
    focus: "50% 50%",
  },
] as const;

const TEAM = ["/people/EV.jpg", "/people/TB.jpg", "/people/DO.jpg"];

// ── Scroll timing, as parts of the pinned scroll (0 to 1) ──
const FADE_END = 0.14; // headline and booking bar gone
const OVERLAY_END = 0.3; // dark tint gone
const SHRINK_END = 0.32; // video down to 86vw × 70vh
const COLLAGE_START = 0.4; // video keeps shrinking, photos come in…
const COLLAGE_END = 0.88; // …and everything is in place
const EDGE = 20; // the video's margin at the start, in px

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const part = (p: number, from: number, to: number) =>
  clamp((p - from) / (to - from));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * The Rosé home hero. The market's video fills the screen with the
 * headline and the booking bar over it. Scrolling down (on screens wider
 * than 768px) pins it while the words and the tint fade, the video shrinks
 * to 86vw × 70vh, then shrinks again as four photos slide in beside it;
 * then the page carries on. On phones (and with reduced motion) it's a
 * still layout: the video card, then the photos two by two.
 */
export default function RoseHero({
  market,
  widget,
}: {
  market: Market;
  widget: BookingWidgetData;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const sideRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const overlay = overlayRef.current;
    const content = contentRef.current;
    if (!section || !card || !overlay || !content) return;

    const still = window.matchMedia(
      "(max-width: 768px), (prefers-reduced-motion: reduce)",
    );
    const sides = sideRefs.current.filter(Boolean) as HTMLDivElement[];
    let frame = 0;

    // Back to the stylesheet's own layout (phones, reduced motion).
    const reset = () => {
      for (const el of [card, overlay, content, ...sides]) {
        el.removeAttribute("style");
      }
    };

    const update = () => {
      frame = 0;
      if (still.matches) return reset();

      const W = window.innerWidth;
      const H = window.innerHeight;
      const travel = section.offsetHeight - H;
      const p = travel > 0 ? clamp(-section.getBoundingClientRect().top / travel) : 0;

      const shrink = ease(part(p, 0, SHRINK_END));
      const collage = ease(part(p, COLLAGE_START, COLLAGE_END));

      // Full screen → 86vw × 70vh → 32vw × 62vh, always centered.
      const w = lerp(lerp(W - EDGE * 2, W * 0.86, shrink), W * 0.32, collage);
      const h = lerp(lerp(H - EDGE * 2, H * 0.7, shrink), H * 0.62, collage);
      card.style.width = `${w}px`;
      card.style.height = `${h}px`;
      card.style.left = `${(W - w) / 2}px`;
      card.style.top = `${(H - h) / 2}px`;

      overlay.style.opacity = String(1 - part(p, 0, OVERLAY_END));

      const fade = part(p, 0, FADE_END);
      content.style.opacity = String(1 - fade);
      content.style.transform = `translateY(${-48 * fade}px)`;
      content.style.visibility = fade >= 1 ? "hidden" : "";

      // The photos slide in from their own side as they fade in.
      sides.forEach((el, i) => {
        const dir = i < 2 ? -1 : 1;
        el.style.opacity = String(collage);
        el.style.transform = `translate3d(${dir * (1 - collage) * W * 0.18}px, 0, 0)`;
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    still.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      still.removeEventListener("change", schedule);
    };
  }, []);

  const [first = "", second = ""] = market.copy.hero.heading;
  // The wavy underline sits under the first two words.
  const words = first.split(" ");
  const underlined = words.slice(0, 2).join(" ");
  const rest = words.slice(2).join(" ");

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby='hero-heading'
    >
      <RoseNav />

      <div className={styles.stage}>
        <div ref={cardRef} className={styles.card}>
          <video
            className={styles.video}
            src={cloudinaryVideo(market.video)}
            poster={cloudinaryPoster(market.video)}
            autoPlay
            muted
            loop
            playsInline
            preload='metadata'
            aria-hidden='true'
          />
          <div ref={overlayRef} className={styles.overlay} aria-hidden='true' />

          <div ref={contentRef} className={styles.content}>
            <p className={styles.eyebrow}>
              <span className={styles.dot} aria-hidden='true' />
              Black car service in {market.city}
            </p>

            <h1 id='hero-heading' className={styles.heading}>
              <span className={styles.line}>
                <span className={styles.underlined}>
                  {underlined}
                  <svg
                    className={styles.squiggle}
                    viewBox='0 0 240 12'
                    preserveAspectRatio='none'
                    aria-hidden='true'
                  >
                    <path
                      d='M2 6c6-5 12-5 18 0s12 5 18 0 12-5 18 0 12 5 18 0 12-5 18 0 12 5 18 0 12-5 18 0 12 5 18 0 12-5 18 0 12 5 18 0 12-5 18 0 12 5 18 0 12-5 18 0'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='2'
                      strokeLinecap='round'
                    />
                  </svg>
                </span>
                {rest && ` ${rest}`}
              </span>{" "}
              <span className={styles.line}>{second}</span>
            </h1>

            <RoseQuoteBar
              serviceTypes={widget.serviceTypes}
              vehicles={widget.vehicles}
            />

            <div className={styles.team}>
              <ul className={styles.avatars} aria-hidden='true'>
                {TEAM.map((src) => (
                  <li key={src} className={styles.avatar}>
                    <Image src={src} alt='' fill sizes='34px' />
                  </li>
                ))}
              </ul>
              <p className={styles.teamText}>
                <strong>Chauffeurs on call 24/7</strong>
                <span>Serving {market.region}</span>
              </p>
            </div>
          </div>
        </div>

        {SIDES.map((s, i) => (
          <div
            key={s.key}
            ref={(el) => {
              sideRefs.current[i] = el;
            }}
            className={`${styles.side} ${styles[s.key]}`}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              sizes='(max-width: 768px) 50vw, 32vw'
              className={styles.sideImg}
              style={{ objectPosition: s.focus }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
