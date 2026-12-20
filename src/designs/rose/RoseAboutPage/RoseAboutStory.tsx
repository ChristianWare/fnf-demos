"use client";

import { Fragment, useEffect, useRef } from "react";
import Image from "next/image";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import RosePill from "../RosePill/RosePill";
import styles from "./RoseAboutPage.module.css";

export type StoryPart =
  { text: string } | { photo: { src: string; alt: string } };

export type StoryNumber = { value: string; unit?: string; label: string };

/**
 * The Rosé About story: the "Story" pill, a big serif paragraph with two
 * small photos set into the line, then four numbers in a row.
 *
 * The paragraph starts faded and fills in word by word as it scrolls up
 * the screen. With reduced motion it's all there from the start.
 */
export default function RoseAboutStory({
  parts,
  numbers,
}: {
  parts: StoryPart[];
  numbers: StoryNumber[];
}) {
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const text = textRef.current;
    if (!text) return;
    const words = Array.from(text.querySelectorAll<HTMLElement>("[data-word]"));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let shown = -1;

    const update = () => {
      frame = 0;
      const H = window.innerHeight;
      const r = text.getBoundingClientRect();
      // Starts filling in when the paragraph's top is 85% of the way down
      // the screen; done when its bottom reaches 55%.
      const from = H * 0.85;
      const to = H * 0.55;
      const travel = from - to + r.height;
      const p = still.matches
        ? 1
        : Math.min(1, Math.max(0, (from - r.top) / travel));
      const n = Math.round(p * words.length);
      if (n === shown) return;
      shown = n;
      words.forEach((w, i) => w.classList.toggle(styles.wordOn, i < n));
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

  return (
    <section className={styles.story} aria-labelledby='about-story-heading'>
      <LayoutWrapper>
        <div className={styles.storyTop}>
          <RosePill text='Story' />
          <h2 id='about-story-heading' className={styles.srOnly}>
            Our story
          </h2>
          <p ref={textRef} className={styles.storyText}>
            {parts.map((part, i) =>
              "text" in part ? (
                <Fragment key={i}>
                  {part.text
                    .split(" ")
                    .filter(Boolean)
                    .map((w, j) => (
                      <Fragment key={j}>
                        <span data-word className={styles.word}>
                          {w}
                        </span>{" "}
                      </Fragment>
                    ))}
                </Fragment>
              ) : (
                <Fragment key={i}>
                  <span className={styles.storyPhoto}>
                    <Image
                      src={part.photo.src}
                      alt={part.photo.alt}
                      fill
                      sizes='96px'
                      className={styles.storyPhotoImg}
                    />
                  </span>{" "}
                </Fragment>
              ),
            )}
          </p>
        </div>

        <ul className={styles.numbers}>
          {numbers.map((n) => (
            <li key={n.label} className={styles.number}>
              <p className={styles.numberValue}>
                {n.value}
                {n.unit && <span className={styles.numberUnit}>{n.unit}</span>}
              </p>
              <p className={styles.numberLabel}>{n.label}</p>
            </li>
          ))}
        </ul>
      </LayoutWrapper>
    </section>
  );
}
