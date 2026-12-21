"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { AIRPORT_FREE_WAIT_MINUTES } from "@/lib/booking/rules";
import RosePill from "../RosePill/RosePill";
import styles from "./RoseAboutStandards.module.css";

/** The Classic About page's standards, as four cards. */
const STANDARDS = [
  {
    title: "Flights tracked",
    text: `We follow your flight and give you ${AIRPORT_FREE_WAIT_MINUTES} minutes of free wait after landing.`,
    photo: { src: "/img7.jpg", alt: "A rider stepping out at the terminal" },
  },
  {
    title: "Spotless cars",
    text: "Every vehicle is detailed before every ride.",
    photo: {
      src: "/images/Suburban/pexels-a2pro-11091622.jpg",
      alt: "A spotless black Suburban against a white wall",
    },
  },
  {
    title: "One price",
    text: "The quote you see is the price you pay. No surge, no late-night markup.",
    photo: { src: "/img8.jpg", alt: "A passenger with a coffee in the back" },
  },
  {
    title: "Quiet by default",
    text: "Chauffeurs follow your lead: conversation if you want it, silence if you don't.",
    photo: {
      src: "/images/other/aboutHeroii.jpg",
      alt: "A chauffeur driving a passenger",
    },
  },
];

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * The Rosé About standards: the heading in the middle inside two rings,
 * with a card in each corner. As the section scrolls up the screen, the
 * cards move out from the middle to their corners and the heading fills
 * in. At 968px and below the heading sits above the cards; with reduced
 * motion everything is simply in place.
 */
export default function RoseAboutStandards({
  brandName,
}: {
  brandName: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const center = centerRef.current;
    if (!section || !center) return;
    const cards = cardRefs.current.filter(Boolean) as HTMLLIElement[];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wide = window.matchMedia("(min-width: 969px)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const H = window.innerHeight;
      const r = section.getBoundingClientRect();
      // 0 when the section's top reaches the bottom of the screen, 1 when
      // its middle reaches the middle.
      const p = still.matches ? 1 : clamp((H - r.top) / (H / 2 + r.height / 2));
      const t = ease(p);
      section.style.setProperty("--reveal", t.toFixed(3));

      if (!wide.matches || still.matches) {
        cards.forEach((c) => {
          c.style.transform = "";
          c.style.opacity = "";
        });
        return;
      }
      // Each card starts half way to the middle, smaller and faded.
      const c = center.getBoundingClientRect();
      const cx = c.left + c.width / 2;
      const cy = c.top + c.height / 2;
      cards.forEach((card) => {
        card.style.transform = "";
        const b = card.getBoundingClientRect();
        const dx = (cx - (b.left + b.width / 2)) * 0.5 * (1 - t);
        const dy = (cy - (b.top + b.height / 2)) * 0.5 * (1 - t);
        card.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${0.82 + 0.18 * t})`;
        card.style.opacity = String(0.15 + 0.85 * t);
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    still.addEventListener("change", schedule);
    wide.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      still.removeEventListener("change", schedule);
      wide.removeEventListener("change", schedule);
    };
  }, []);

  const words = `Why riders choose ${brandName}`.split(" ");

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby='about-standards-heading'
    >
      <div className={styles.grid}>
        <div ref={centerRef} className={styles.center}>
          <span className={styles.ring} aria-hidden='true' />
          <span className={styles.ringInner} aria-hidden='true' />
          <div className={styles.centerContent}>
            <RosePill text='Our standards' />
            <h2 id='about-standards-heading' className={styles.heading}>
              {words.map((w, i) => (
                <span
                  key={i}
                  className={styles.word}
                  style={{ "--i": i / words.length } as React.CSSProperties}
                >
                  {w}{" "}
                </span>
              ))}
            </h2>
            <Link href='/book' className={styles.button}>
              Book a ride
            </Link>
          </div>
        </div>

        <ol className={styles.cards}>
          {STANDARDS.map((s, i) => (
            <li
              key={s.title}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className={`${styles.card} ${styles[`c${i + 1}`]}`}
            >
              <div className={styles.cardTop}>
                <span className={styles.num}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={styles.photo}>
                  <Image
                    src={s.photo.src}
                    alt={s.photo.alt}
                    fill
                    sizes='96px'
                    className={styles.photoImg}
                  />
                </span>
              </div>
              <h3 className={styles.cardTitle}>{s.title}</h3>
              <p className={styles.cardText}>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
