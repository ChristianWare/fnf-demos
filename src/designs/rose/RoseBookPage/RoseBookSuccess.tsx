import Link from "next/link";
import {
  DEFAULT_STEPS,
  type WhatHappensStep,
} from "@/components/shared/WhatHappensNext/WhatHappensNext";
import EstimateDownload from "@/app/book/success/EstimateDownload";
import RoseNav from "../RoseNav/RoseNav";
import RosePill from "../RosePill/RosePill";
import bookStyles from "./RoseBook.module.css";
import styles from "./RoseBookSuccess.module.css";

function Arrow() {
  return (
    <span className={styles.arrow} aria-hidden='true'>
      <svg viewBox='0 0 24 24'>
        <path d='M5 12h14M13 6l6 6-6 6' />
      </svg>
    </span>
  );
}

function Check() {
  return (
    <svg viewBox='0 0 24 24' className={styles.check} aria-hidden='true'>
      <path d='M4 12.5 9.5 18 20 6.5' />
    </svg>
  );
}

/**
 * The Rosé /book/success page: the heading, request ID and status, and the
 * link to track it on the left; what happens next in a wine panel on the
 * right. Under them, the estimate PDF (the same card as Classic, in Rosé's
 * colours) and, for guests, an account to keep the ride in. The same words
 * as the Classic page.
 */
export default function RoseBookSuccess({
  id,
  trackHref,
  nextTrack,
  isGuest,
  phone,
  phoneTel,
  steps = DEFAULT_STEPS,
}: {
  id: string | null;
  trackHref: string | null;
  /** "?next=…" for the account links, or "". */
  nextTrack: string;
  isGuest: boolean;
  phone: string;
  phoneTel: string;
  steps?: WhatHappensStep[];
}) {
  return (
    <section className={styles.section} aria-labelledby='success-heading'>
      <RoseNav solid />

      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.content}>
            <RosePill text='Request received' />
            <h1 id='success-heading' className={styles.heading}>
              Request received
            </h1>
            <p className={styles.intro}>
              Dispatch will check your trip and email you a payment link once
              it&apos;s approved, usually within 24 hours. Nothing is charged
              before then.
            </p>

            {id ? (
              <dl className={styles.details}>
                <div className={styles.detail}>
                  <dt className={styles.detailLabel}>Request ID</dt>
                  <dd className={styles.detailValue}>{id.toUpperCase()}</dd>
                </div>
                <div className={styles.detail}>
                  <dt className={styles.detailLabel}>Status</dt>
                  <dd className={styles.detailValue}>
                    <span className={styles.statusDot} aria-hidden='true' />
                    Waiting for review
                  </dd>
                </div>
              </dl>
            ) : null}

            {trackHref ? (
              <Link href={trackHref} className={styles.button}>
                Track your request
                <Arrow />
              </Link>
            ) : null}

            <p className={styles.note}>
              A confirmation with your trip details is on its way to your inbox.
              Don&apos;t see it? Check spam, or call dispatch on{" "}
              <a href={`tel:${phoneTel}`}>{phone}</a>.
            </p>
          </div>

          <div className={styles.panel}>
            <p className={styles.panelTitle}>What happens next</p>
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
                        <span className={`${styles.tag} ${styles.tagNow}`}>
                          Now
                        </span>
                      ) : null}
                    </span>
                    <span className={styles.stepCopy}>{s.description}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className={styles.notice}>
              <strong>No payment yet.</strong> Nothing is charged until dispatch
              approves your trip and you pay by the link.
            </p>
          </div>
        </div>

        {id || isGuest ? (
          <div className={styles.extras}>
            {id ? (
              <div className={`${bookStyles.tokens} ${styles.estimate}`}>
                <EstimateDownload bookingId={id} />
              </div>
            ) : null}

            {isGuest && trackHref ? (
              <div className={styles.card}>
                <p className={styles.cardTitle}>Keep your rides in one place</p>
                <p className={styles.cardCopy}>
                  Create an account to follow your requests and updates, and
                  book faster next time.
                </p>
                <div className={styles.cardActions}>
                  <Link
                    href={`/register${nextTrack}`}
                    className={styles.button}
                  >
                    Create account
                    <Arrow />
                  </Link>
                  <Link href={`/login${nextTrack}`} className={styles.outline}>
                    Sign in
                  </Link>
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
