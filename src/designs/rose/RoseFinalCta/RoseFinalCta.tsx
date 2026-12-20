"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { VIDEOS } from "@/lib/videos";
import styles from "./RoseFinalCta.module.css";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeInOut = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

/**
 * The Rosé home page's closing call to book. The section pins in the
 * middle of the screen as a pill with a video inside; scrolling on grows
 * the pill into a rounded box and then the whole screen, after which the
 * page scrolls on. "Reduce motion" shows it as a still rounded box.
 */
export default function RoseFinalCta() {
  const sectionRef = useRef<HTMLElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const box = boxRef.current;
    const video = videoRef.current;
    if (!section || !box || !video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      // Where it starts: a pill, as wide as the reference's (970px) or the
      // screen less a margin, and not quite half as tall.
      const w0 = Math.min(970, vw - 32);
      const h0 = Math.min(vh * 0.6, vw < 568 ? w0 * 0.62 : w0 * 0.42);
      let p = 0.65;
      if (!reduced.matches) {
        const rect = section.getBoundingClientRect();
        const run = section.offsetHeight - vh;
        p = run > 0 ? clamp(-rect.top / run) : 1;
      }
      const e = easeInOut(p);
      box.style.width = `${lerp(w0, vw, e)}px`;
      box.style.height = `${lerp(h0, vh, e)}px`;
      // Fully round at first, square once it fills the screen.
      box.style.borderRadius = `${(h0 / 2) * Math.pow(1 - e, 1.6)}px`;
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // The video plays only while the section is on screen.
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !reduced.matches)
        video.play().catch(() => {});
      else video.pause();
    });
    io.observe(section);

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    reduced.addEventListener("change", request);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      reduced.removeEventListener("change", request);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby='rose-cta-heading'
    >
      <div className={styles.stage}>
        <div ref={boxRef} className={styles.box}>
          <video
            ref={videoRef}
            className={styles.video}
            src={VIDEOS.airports.src}
            poster={VIDEOS.airports.poster}
            muted
            loop
            playsInline
            preload='metadata'
            aria-hidden='true'
          />
          <div className={styles.tint} aria-hidden='true' />
          <div className={styles.content}>
            <h2 id='rose-cta-heading' className={styles.heading}>
              Tell us where you
              <br />
              need to be next.
            </h2>
            <Link href='/book' className={styles.button}>
              Book a ride
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
