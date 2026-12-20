"use client";

import Image from "next/image";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import { useScrollSteps } from "@/components/shared/ScrollSteps/useScrollSteps";
import RosePill from "../RosePill/RosePill";
import type { HistoryStep } from "./aboutContent";
import styles from "./RoseAboutHistory.module.css";

/**
 * The Rosé About story, in three steps: The idea, Today and Next (like the
 * Silver State About story). On wide screens the block pins as you scroll
 * and the steps change in turn: the card's story and numbers, the photo
 * and the plum box move together. Clicking a step scrolls to it. At 1068px
 * and below, or whenever the block doesn't fit on screen, it's a plain
 * click-to-switch block.
 *
 * All the steps are always in the page, stacked in the same spot, so the
 * block is as tall as its tallest step and never jumps when it changes.
 */
export default function RoseAboutHistory({ steps }: { steps: HistoryStep[] }) {
  const { trackRef, stickyRef, active, setActive } = useScrollSteps(
    steps.length,
    { disableBelow: 1068 },
  );
  const on = (i: number) => i === active;
  const cls = (i: number, base: string, onCls: string) =>
    `${base} ${on(i) ? onCls : ""}`;

  return (
    <section className={styles.section} aria-labelledby='about-history-heading'>
      <LayoutWrapper>
        <div className={styles.top}>
          <div>
            <RosePill text='Our story' />
            {/* Two lines, set by the break */}
            <h2 id='about-history-heading' className={styles.heading}>
              Behind the wheel,
              <br />
              not behind a desk
            </h2>
          </div>
          <p className={styles.intro}>
            One set of rules, every ride, at every hour. The fleet can grow; the
            rules don&apos;t change.
          </p>
        </div>

        <div ref={trackRef} className={styles.track}>
          <div ref={stickyRef} className={styles.sticky}>
            <div className={styles.grid}>
              {/* ── The card ── */}
              <div className={styles.card}>
                <div className={styles.cardTop}>
                  <div
                    className={styles.tabs}
                    role='group'
                    aria-label='Our story'
                  >
                    {steps.map((s, i) => (
                      <button
                        key={s.id}
                        type='button'
                        aria-pressed={on(i)}
                        aria-controls='about-history-panels'
                        className={cls(i, styles.tab, styles.tabOn)}
                        onClick={() => setActive(i)}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                  <div className={styles.stack}>
                    {steps.map((s, i) => (
                      <p
                        key={s.id}
                        className={cls(i, styles.when, styles.on)}
                        aria-hidden={!on(i)}
                      >
                        {s.when}
                      </p>
                    ))}
                  </div>
                </div>

                <div
                  id='about-history-panels'
                  aria-live='polite'
                  className={styles.stack}
                >
                  {steps.map((s, i) => (
                    <div
                      key={s.id}
                      className={cls(i, styles.panel, styles.on)}
                      aria-hidden={!on(i)}
                      inert={!on(i)}
                    >
                      <div className={styles.story}>
                        {s.paragraphs.map((p) => (
                          <p key={p.slice(0, 24)} className={styles.para}>
                            {p}
                          </p>
                        ))}
                      </div>
                      <dl className={styles.rows}>
                        {s.rows.map((r) => (
                          <div key={r.label} className={styles.row}>
                            <dt className={styles.rowText}>
                              <span className={styles.rowLabel}>{r.label}</span>
                              <span className={styles.rowSub}>{r.sub}</span>
                            </dt>
                            <dd className={styles.rowValue}>{r.value}</dd>
                          </div>
                        ))}
                      </dl>
                      <p className={styles.note}>{s.note}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── Photo + plum box ── */}
              <div className={styles.right}>
                <div className={styles.photo}>
                  {steps.map((s, i) => (
                    <Image
                      key={s.id}
                      src={s.photo.src}
                      alt={on(i) ? s.photo.alt : ""}
                      aria-hidden={!on(i)}
                      fill
                      sizes='(max-width: 1068px) 100vw, 35vw'
                      className={cls(i, styles.img, styles.imgOn)}
                    />
                  ))}
                </div>
                <aside className={`${styles.box} ${styles.stack}`}>
                  {steps.map((s, i) => (
                    <div
                      key={s.id}
                      className={cls(i, styles.boxPanel, styles.on)}
                      aria-hidden={!on(i)}
                    >
                      <h3 className={styles.boxTitle}>{s.box.title}</h3>
                      <ol className={styles.list}>
                        {s.box.items.map((item, n) => (
                          <li key={item} className={styles.listItem}>
                            <span className={styles.listNum}>
                              {String(n + 1).padStart(2, "0")}
                            </span>
                            {item}
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </aside>
              </div>
            </div>
          </div>
        </div>
      </LayoutWrapper>
    </section>
  );
}
