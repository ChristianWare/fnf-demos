"use client";

import { useEffect, useRef } from "react";
import styles from "./RoseFooter.module.css";

/**
 * The operator's name across the bottom of the Rosé footer, in the h1's
 * serif, as wide as the footer, with its bottom edge cut off by the page's
 * end (like the Silver State footer's wordmark).
 *
 * Names differ in length, so it's sized to fit: the CSS makes a first
 * guess from the number of letters (so the page doesn't jump), then this
 * measures the name and sets the exact size, again whenever the footer
 * changes width or the font finishes loading.
 */
export default function RoseWordmark({ text }: { text: string }) {
  const boxRef = useRef<HTMLParagraphElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const span = textRef.current;
    if (!box || !span) return;

    const fit = () => {
      // Measure at 100px, then scale to the box's width.
      box.style.fontSize = "100px";
      const w = span.getBoundingClientRect().width;
      if (w > 0) box.style.fontSize = `${(100 * box.clientWidth) / w}px`;
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    void document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, [text]);

  return (
    <p
      ref={boxRef}
      className={styles.wordmark}
      aria-hidden='true'
      style={{ "--chars": Math.max(text.length, 1) } as React.CSSProperties}
    >
      <span ref={textRef} className={styles.wordmarkText}>
        {text}
      </span>
    </p>
  );
}
