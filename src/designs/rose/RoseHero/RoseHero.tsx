"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { BookingWidgetData } from "@/lib/booking/widgetData";
import { cloudinaryPoster, cloudinaryVideo } from "@/lib/videos";
import type { Market } from "@/markets";
import RoseNav from "../RoseNav/RoseNav";
import RoseQuoteBar from "./RoseQuoteBar";
import styles from "./RoseHero.module.css";

/** The four photos that join the video at the end of the scroll. */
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
    src: "/images/Yukon/pexels-charlotteblackcarservice-38815352.jpg",
    alt: "A black Yukon with its lights on outside a house at night",
    focus: "35% 55%",
  },
] as const;

const TEAM = ["/people/EV.jpg", "/people/TB.jpg", "/people/DO.jpg"];

/** The hand-drawn wave under the headline's first line. */
const WAVE =
  "M1.7 5.2C4.67 5.2 4.11 1.7 7.09 1.7S9.5 5.2 12.48 5.2 14.9 8.7 17.87 8.7 20.29 5.2 23.27 5.2 25.68 1.7 28.66 1.7 31.07 5.2 34.05 5.2 36.47 8.7 39.45 8.7 41.86 5.2 44.84 5.2 47.25 1.7 50.23 1.7 52.65 5.2 55.62 5.2 58.04 8.7 61.02 8.7 63.43 5.2 66.41 5.2 68.82 1.7 71.8 1.7 74.22 5.2 77.2 5.2 79.61 8.7 82.59 8.7 85 5.2 87.98 5.2 90.4 1.7 93.37 1.7 95.79 5.2 98.77 5.2 101.18 8.7 104.16 8.7 106.58 5.2 109.55 5.2 111.97 1.7 114.95 1.7 117.36 5.2 120.34 5.2 122.75 8.7 125.73 8.7 128.15 5.2 131.13 5.2 133.54 1.7 136.52 1.7 138.93 5.2 141.91 5.2 144.33 8.7 147.3 8.7 149.72 5.2 152.7 5.2 155.11 1.7 158.09 1.7 160.5 5.2 163.48 5.2 165.9 8.7 168.88 8.7 171.29 5.2 174.27 5.2 176.68 1.7 179.66 1.7 182.08 5.2 185.05 5.2 187.47 8.7 190.45 8.7 192.86 5.2 195.84 5.2 198.25 1.7 201.23 1.7 203.65 5.2 206.63 5.2 209.04 8.7 212.02 8.7 214.43 5.2 217.41 5.2 219.83 1.7 222.8 1.7 225.22 5.2 228.2 5.2 230.61 8.7 233.59 8.7 236 5.2 238.98 5.2 241.4 1.7 244.38 1.7 246.79 5.2 249.77 5.2 252.18 8.7 255.16 8.7 257.58 5.2 260.55 5.2 262.97 1.7 265.95 1.7 268.36 5.2 271.34 5.2 273.75 8.7 276.73 8.7 279.15 5.2 282.13 5.2 284.54 1.7 287.52 1.7 289.93 5.2 292.91 5.2 295.33 8.7 298.3 8.7 300.72 5.2 303.7 5.2";

// ── Scroll timing, as parts of the pinned scroll (0 to 1) ──
const FADE_END = 0.14; // headline and booking bar gone
const OVERLAY_END = 0.3; // dark tint gone
const SHRINK_END = 0.32; // video down to 86vw × 70vh
const COLLAGE_START = 0.4; // video keeps shrinking, photos come in…
const COLLAGE_END = 0.88; // …and everything is in place
const EDGE = 20; // the video's margin at the start, in px
const GAP = 0.013; // between the video and the photos, as part of the width
const SLIDE_START_VH = 1.05668; // the photos start once the video is this many vh wide

// ── Phones (568px and below): the same story, in a tall layout ──
// The video settles in the top half and two photos glide in from the
// left and right to sit side by side under it.
const P_SHRINK_END = 0.4; // video down to its final size
const P_COLLAGE_START = 0.42; // photos start gliding in…
const P_COLLAGE_END = 0.85; // …and are in place
const P_EDGE = 10; // the video's margin at the start, in px
const P_SIDE = 16; // the margin either side at the end, in px
const P_GAP = 10; // between the video and the photos, in px
const P_CARD_H = 0.46; // the video's final height, as part of the screen
const P_PHOTO_H = 0.22; // the photos' height, as part of the screen
/** Which two photos join the video on phones (their place in SIDES). */
const PHONE_SIDES = [0, 2];

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const part = (p: number, from: number, to: number) =>
  clamp((p - from) / (to - from));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
// Gentle at both ends, for the photos' slide: they start moving as soon
// as their moment comes, and settle softly.
const smooth = (t: number) => (1 - Math.cos(Math.PI * t)) / 2;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * The Rosé home hero. The market's video fills the screen with the
 * headline and the booking bar over it. Scrolling down pins it while the
 * words and the tint fade and the video shrinks; then the photos glide in
 * and the page carries on.
 *
 * Wider than 568px: the video shrinks to 86vw × 70vh, then shrinks again
 * as four photos slide in beside it from the edges of the screen.
 *
 * Phones (568px and below): the video settles in the top half of the
 * screen and two photos glide in from the left and right to sit side by
 * side under it. The headline has a "Get a quote" button in place of the
 * booking bar, which sits just below the hero instead. Heights come from
 * the stage, which is sized in svh, so the iPhone address bar growing and
 * shrinking doesn't make it shudder.
 *
 * With reduced motion it's a still layout: the video card, then the
 * photos two by two.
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

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const phone = window.matchMedia("(max-width: 568px)");
    const stage = card.parentElement as HTMLElement;
    const sides = sideRefs.current.filter(Boolean) as HTMLDivElement[];
    let frame = 0;

    // Back to the stylesheet's own layout (reduced motion).
    const reset = () => {
      for (const el of [card, overlay, content, ...sides]) {
        el.removeAttribute("style");
      }
    };

    const progress = (H: number) => {
      const travel = section.offsetHeight - H;
      return travel > 0
        ? clamp(-section.getBoundingClientRect().top / travel)
        : 0;
    };

    // The words and the tint, the same at every size.
    const fadeWords = (p: number) => {
      overlay.style.opacity = String(1 - part(p, 0, OVERLAY_END));
      const fade = part(p, 0, FADE_END);
      content.style.opacity = String(1 - fade);
      content.style.transform = `translateY(${-48 * fade}px)`;
      content.style.visibility = fade >= 1 ? "hidden" : "";
    };

    const place = (
      el: HTMLElement,
      x: number,
      y: number,
      w: number,
      h: number,
    ) => {
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.width = `${w}px`;
      el.style.height = `${h}px`;
    };

    const updatePhone = () => {
      const W = window.innerWidth;
      const H = stage.clientHeight; // 100svh: steady while the address bar moves
      const p = progress(H);
      fadeWords(p);

      // The block at the end: the video, then the two photos under it,
      // together in the middle of the screen.
      const cw = W - P_SIDE * 2;
      const ch = H * P_CARD_H;
      const ph = H * P_PHOTO_H;
      const pw = (cw - P_GAP) / 2;
      const top = (H - (ch + P_GAP + ph)) / 2;
      const left = (W - cw) / 2;

      const shrink = ease(part(p, 0, P_SHRINK_END));
      const w = lerp(W - P_EDGE * 2, cw, shrink);
      const h = lerp(H - P_EDGE * 2, ch, shrink);
      place(card, (W - w) / 2, lerp(P_EDGE, top, shrink), w, h);

      // The photos wait just off the left and right edges, then glide in
      // to sit side by side under the video.
      const slide = smooth(part(p, P_COLLAGE_START, P_COLLAGE_END));
      const y = top + ch + P_GAP;
      PHONE_SIDES.forEach((n, i) => {
        const el = sides[n];
        if (!el) return;
        const home = i === 0 ? left : left + pw + P_GAP;
        const from = i === 0 ? -pw : W;
        place(el, home, y, pw, ph);
        el.style.transform = `translate3d(${lerp(from, home, slide) - home}px, 0, 0)`;
        el.style.visibility = slide > 0 ? "visible" : "hidden";
      });
    };

    const update = () => {
      frame = 0;
      if (still.matches) return reset();
      if (phone.matches) return updatePhone();

      const W = window.innerWidth;
      const H = window.innerHeight;
      const p = progress(H);

      const shrink = ease(part(p, 0, SHRINK_END));
      const collage = ease(part(p, COLLAGE_START, COLLAGE_END));

      // Full screen → 86vw × 70vh → 32vw × 62vh, always centered.
      const w = lerp(lerp(W - EDGE * 2, W * 0.86, shrink), W * 0.32, collage);
      const h = lerp(lerp(H - EDGE * 2, H * 0.7, shrink), H * 0.62, collage);
      place(card, (W - w) / 2, (H - h) / 2, w, h);

      fadeWords(p);

      // The photos wait off screen until the video, shrinking again after
      // its 86vw × 70vh stop, is down to about 105.67vh wide. Then they
      // glide in from the left and right edges and come to rest where the
      // stylesheet puts them (.lt, .lb, .rt, .rb) as the video stops.
      // They never come closer to the video than the gap, so it never
      // covers them.
      const startW = Math.min(H * SLIDE_START_VH, W * 0.86);
      const endW = W * 0.32;
      const slide =
        p < COLLAGE_START ? 0 : smooth(clamp((startW - w) / (startW - endW)));
      const gap = W * GAP;
      const cardLeft = (W - w) / 2;
      const cardRight = cardLeft + w;
      sides.forEach((el, i) => {
        // Coming back from the phone layout: the stylesheet's places again.
        el.style.left = el.style.top = el.style.width = el.style.height = "";
        const home = el.offsetLeft;
        const width = el.offsetWidth;
        let x: number;
        if (i < 2) {
          const from = -width; // touching the left edge, out of sight
          x = Math.min(lerp(from, home, slide), cardLeft - gap - width);
        } else {
          const from = W; // touching the right edge, out of sight
          x = Math.max(lerp(from, home, slide), cardRight + gap);
        }
        el.style.transform = `translate3d(${x - home}px, 0, 0)`;
        el.style.visibility = slide > 0 ? "visible" : "hidden";
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    still.addEventListener("change", schedule);
    phone.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      still.removeEventListener("change", schedule);
      phone.removeEventListener("change", schedule);
    };
  }, []);

  const [first = "", second = ""] = market.copy.hero.heading;

  return (
    <>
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
            <div
              ref={overlayRef}
              className={styles.overlay}
              aria-hidden='true'
            />

            <div ref={contentRef} className={styles.content}>
              <p className={styles.eyebrow}>
                <span className={styles.dot} aria-hidden='true' />
                Black car service in {market.city}
              </p>

              <h1 id='hero-heading' className={styles.heading}>
                <span className={`${styles.line} ${styles.firstLine}`}>
                  {first}
                  {/* The wave under the first line (the same drawing at
                    every size: it scales with the headline). */}
                  <svg
                    className={styles.wave}
                    viewBox='0 0 306 11'
                    fill='none'
                    aria-hidden='true'
                  >
                    <path
                      d={WAVE}
                      stroke='currentColor'
                      strokeWidth='3.39'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                </span>{" "}
                <span className={styles.line}>{second}</span>
              </h1>

              <RoseQuoteBar
                serviceTypes={widget.serviceTypes}
                vehicles={widget.vehicles}
              />

              {/* Phones: the booking bar sits just below the hero. */}
              <a href='#rose-quote' className={styles.quoteButton}>
                Get a quote
              </a>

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
                // They start off screen: load them now, not when they
                // scroll into view.
                loading='eager'
                className={styles.sideImg}
                style={{ objectPosition: s.focus }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Phones: the booking bar, right after the hero. */}
      <div id='rose-quote' className={styles.phoneQuote}>
        <h2 className={styles.phoneQuoteTitle}>Get a quote</h2>
        <RoseQuoteBar
          serviceTypes={widget.serviceTypes}
          vehicles={widget.vehicles}
          source='home:hero-rose-phone'
        />
      </div>
    </>
  );
}
