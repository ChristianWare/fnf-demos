"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { VIDEOS } from "@/lib/videos";
import styles from "./RoseAboutPage.module.css";

/** The photos around the video: an outer one and a column of two on each
 *  side. Stand-ins until Rosé has its own. */
const PHOTOS = [
  {
    key: "lo",
    src: "/images/Suburban/pexels-charlotteblackcarservice-36377051.jpg",
    alt: "A chauffeur in a suit standing beside his black Suburban",
  },
  {
    key: "lt",
    src: "/img7.jpg",
    alt: "A rider stepping out of a black SUV at the airport",
  },
  {
    key: "lb",
    src: "/img10.jpg",
    alt: "A bride with her bouquet in the back of a black car",
  },
  {
    key: "rt",
    src: "/img11.jpg",
    alt: "A rider laughing in the back seat at night",
  },
  {
    key: "rb",
    src: "/img8.jpg",
    alt: "A passenger with a coffee in the back seat",
  },
  {
    key: "ro",
    src: "/images/Sprinter/pexels-charlotteblackcarservice-36377062.jpg",
    alt: "A black Sprinter van on a city road",
  },
] as const;

// ── Sizes at the start, as parts of the screen's width ──
const WIDE = { video: 0.305, col: 0.152, outer: 0.164, gap: 0.0126 };
const NARROW = { video: 0.5, col: 0.21, outer: 0.3, gap: 0.02 }; // 768px and below
const COL_RATIO = 1.147; // column photos: height ÷ width
const OUTER_RATIO = 1.54; // outer photos: height ÷ width
const VIDEO_H = 0.915; // the video's height, as part of a column's height
const EDGE = 20; // the video's margin when it fills the screen, in px
const P_EDGE = 10; // the same on phones

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => (1 - Math.cos(Math.PI * t)) / 2;

/**
 * The Rosé About gallery. The video sits in the middle of the screen with
 * a column of two photos on each side and a taller photo beyond each
 * column. The section pins (the stage is sticky) and, as you scroll, the
 * video grows to fill the screen, pushing the photos out past the edges.
 * Then the next section scrolls up over it (it starts 100svh early: see
 * .drivers in the CSS).
 *
 * The button on the video pauses it. With reduced motion it doesn't pin
 * or grow: the video and photos stay as they start.
 */
export default function RoseAboutGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoBoxRef = useRef<HTMLDivElement>(null);
  const photoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const box = videoBoxRef.current;
    if (!section || !stage || !box) return;
    const photos = photoRefs.current.filter(Boolean) as HTMLDivElement[];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = window.matchMedia("(max-width: 768px)");
    const phone = window.matchMedia("(max-width: 568px)");
    let frame = 0;

    const place = (
      el: HTMLElement,
      x: number,
      y: number,
      w: number,
      h: number,
    ) => {
      el.style.width = `${w}px`;
      el.style.height = `${h}px`;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const update = () => {
      frame = 0;
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      // The section is the stage, the growing, then 100svh for the next
      // section to slide over: only the growing counts here.
      const travel = section.offsetHeight - H * 2;
      const p =
        still.matches || travel <= 0
          ? 0
          : clamp(-section.getBoundingClientRect().top / travel);
      const t = smooth(p);
      const s = narrow.matches ? NARROW : WIDE;
      const edge = phone.matches ? P_EDGE : EDGE;

      // The gap opens by the video's margin as it grows, so no sliver of
      // a photo is left at the screen's edges at the end.
      const gap = W * s.gap + edge * t;
      const colW = W * s.col;
      const colH = colW * COL_RATIO;
      const stackH = colH * 2 + W * s.gap;

      // The video: from its start size to the whole screen, centered.
      const vw = lerp(W * s.video, W - edge * 2, t);
      const vh = lerp(stackH * VIDEO_H, H - edge * 2, t);
      const vx = (W - vw) / 2;
      place(box, vx, (H - vh) / 2, vw, vh);

      // The photos keep their size and stay a gap away from the video,
      // so they're pushed out as it grows.
      const colTop = (H - stackH) / 2;
      const leftCol = vx - gap - colW;
      const rightCol = vx + vw + gap;
      const outerW = W * s.outer;
      const outerH = outerW * OUTER_RATIO;
      const outerTop = (H - outerH) / 2;
      const spots = [
        [leftCol - gap - outerW, outerTop, outerW, outerH], // lo
        [leftCol, colTop, colW, colH], // lt
        [leftCol, colTop + colH + W * s.gap, colW, colH], // lb
        [rightCol, colTop, colW, colH], // rt
        [rightCol, colTop + colH + W * s.gap, colW, colH], // rb
        [rightCol + colW + gap, outerTop, outerW, outerH], // ro
      ];
      photos.forEach((el, i) => {
        const [x, y, w, h] = spots[i];
        place(el, x, y, w, h);
        // Out of sight once it's past the edge
        el.style.visibility = x + w < 0 || x > W ? "hidden" : "";
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    still.addEventListener("change", schedule);
    narrow.addEventListener("change", schedule);
    phone.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      still.removeEventListener("change", schedule);
      narrow.removeEventListener("change", schedule);
      phone.removeEventListener("change", schedule);
    };
  }, []);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play().catch(() => {});
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <section
      ref={sectionRef}
      className={styles.gallery}
      aria-label='Rides we drive'
    >
      <div ref={stageRef} className={styles.galleryStage}>
        {PHOTOS.map((ph, i) => (
          <div
            key={ph.key}
            ref={(el) => {
              photoRefs.current[i] = el;
            }}
            className={styles.galleryPhoto}
          >
            <Image
              src={ph.src}
              alt={ph.alt}
              fill
              sizes='(max-width: 768px) 30vw, 17vw'
              className={styles.galleryImage}
            />
          </div>
        ))}

        <div ref={videoBoxRef} className={styles.galleryVideo}>
          <video
            ref={videoRef}
            className={styles.galleryVideoEl}
            src={VIDEOS.about.src}
            poster={VIDEOS.about.poster}
            autoPlay
            muted
            loop
            playsInline
            preload='metadata'
            aria-hidden='true'
          />
          <button
            type='button'
            className={styles.pause}
            onClick={toggle}
            aria-label={paused ? "Play the video" : "Pause the video"}
          >
            {paused ? (
              <svg viewBox='0 0 24 24' aria-hidden='true'>
                <path d='M8 5.5v13l10-6.5z' className={styles.pauseFill} />
              </svg>
            ) : (
              <svg viewBox='0 0 24 24' aria-hidden='true'>
                <rect x='7' y='5.5' width='3.4' height='13' rx='1' />
                <rect x='13.6' y='5.5' width='3.4' height='13' rx='1' />
              </svg>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
