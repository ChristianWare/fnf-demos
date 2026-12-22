"use client";

import { useEffect, useRef } from "react";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import Button from "@/components/shared/Button/Button";
import { useMarket } from "@/components/Providers/MarketProvider";
import { useBrand } from "@/components/Providers/BrandProvider";
import { AIRPORT_FREE_WAIT_MINUTES } from "@/lib/booking/rules";
import { cloudinaryPoster, cloudinaryVideo } from "@/lib/videos";
import styles from "./WhyChooseUs.module.css";

// The proof points under the copy: a label and a short badge. Only what
// the booking system itself guarantees.
const PROOF = [
  { label: "Free airport wait", badge: `${AIRPORT_FREE_WAIT_MINUTES} min` },
  { label: "Book online", badge: "24/7" },
  { label: "Flights tracked", badge: "Every ride" },
  { label: "Surge pricing", badge: "Never" },
];

export default function WhyChooseUs() {
  const market = useMarket();
  const brand = useBrand();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Only play while the section is on screen, and not at all for
  // "reduce motion". We watch the section, not the video: the video is
  // position: fixed, so it always counts as on screen.
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = false;

    const sync = () => {
      if (onScreen && !reduced.matches) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              onScreen = entry.isIntersecting;
              sync();
            },
            { threshold: 0 },
          )
        : null;

    if (io) io.observe(section);
    else {
      onScreen = true;
      sync();
    }

    reduced.addEventListener("change", sync);
    return () => {
      io?.disconnect();
      reduced.removeEventListener("change", sync);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby='why-heading'
    >
      {/* Background video: the market's home hero video (src/markets),
          fixed to the screen, seen through the section */}
      <video
        ref={videoRef}
        className={styles.video}
        src={cloudinaryVideo(market.video)}
        poster={cloudinaryPoster(market.video)}
        muted
        loop
        playsInline
        preload='metadata'
        aria-hidden='true'
      />
      <div className={styles.overlay} aria-hidden='true' />

      <LayoutWrapper>
        <div className={styles.content}>
          <p className={styles.tag}>
            <span className={styles.tagDot} aria-hidden='true' />
            Why {brand.name}
          </p>
          <h2 id='why-heading' className={`${styles.heading} h2`}>
            Why choose us?
          </h2>
          <p className={`${styles.copy} mediumParagrapgh`}>
            Professional, licensed chauffeurs who know{" "}
            {market.copy.chauffeursKnow}, and a car detailed before each ride.
            We track your flight, take bookings at any hour, and never add surge
            pricing after {market.copy.noSurgeAfter}.
          </p>
          <ul className={styles.proof}>
            {PROOF.map((p) => (
              <li key={p.label} className={styles.chip}>
                <span className={styles.chipLabel}>{p.label}</span>
                <span className={styles.chipBadge}>{p.badge}</span>
              </li>
            ))}
          </ul>
          <div className={styles.cta}>
            <Button href='/book' text='Book a ride' btnType='whiteMain' arrow />
          </div>
        </div>
      </LayoutWrapper>
    </section>
  );
}
