import type { ReactNode } from "react";
import {
  DEFAULT_STEPS,
  type WhatHappensStep,
} from "@/components/shared/WhatHappensNext/WhatHappensNext";
import styles from "./RoseBookSuccess.module.css";

function Check() {
  return (
    <svg viewBox='0 0 24 24' className={styles.check} aria-hidden='true'>
      <path d='M4 12.5 9.5 18 20 6.5' />
    </svg>
  );
}

const DEFAULT_NOTICE = (
  <>
    <strong>No payment yet.</strong> Nothing is charged until dispatch approves
    your trip and you pay by the link.
  </>
);

/**
 * The Rosé "What happens next" panel, for /book/success and /book/track: a
 * wine panel with the steps from request to confirmed ride. Done and
 * current steps get pink circles and a tag; upcoming ones are outlined.
 */
export default function RoseWhatHappensNext({
  title = "What happens next",
  steps = DEFAULT_STEPS,
  notice = DEFAULT_NOTICE,
}: {
  title?: string;
  steps?: WhatHappensStep[];
  /** A line under the steps; null for none. */
  notice?: ReactNode;
}) {
  return (
    <div className={styles.panel}>
      <p className={styles.panelTitle}>{title}</p>
      <ol className={styles.steps}>
        {steps.map((s, i) => (
          <li
            key={s.title}
            className={`${styles.step} ${styles[s.status]}`}
            aria-current={s.status === "current" ? "step" : undefined}
          >
            <span className={styles.stepNum}>
              {s.status === "complete" ? (
                <Check />
              ) : (
                String(i + 1).padStart(2, "0")
              )}
            </span>
            <span className={styles.stepText}>
              <span className={styles.stepTitle}>
                {s.title}
                {s.status === "complete" ? (
                  <span className={styles.tag}>Done</span>
                ) : s.status === "current" ? (
                  <span className={`${styles.tag} ${styles.tagNow}`}>Now</span>
                ) : null}
              </span>
              <span className={styles.stepCopy}>{s.description}</span>
            </span>
          </li>
        ))}
      </ol>
      {notice ? <p className={styles.notice}>{notice}</p> : null}
    </div>
  );
}
