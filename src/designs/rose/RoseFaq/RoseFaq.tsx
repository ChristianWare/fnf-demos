"use client";

import { useState } from "react";
import Image from "next/image";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import { useBrand } from "@/components/Providers/BrandProvider";
import { useMarket } from "@/components/Providers/MarketProvider";
import { homeFaqsFor } from "@/lib/homeFaqs";
import RosePill from "../RosePill/RosePill";
import styles from "./RoseFaq.module.css";

const TEAM = ["/people/EV.jpg", "/people/TB.jpg", "/people/DO.jpg"];

export type RoseFaqItem = {
  id: string | number;
  question: string;
  answer: string;
};

/**
 * The Rosé FAQ: the heading and a "still have questions?" card on the
 * left, the questions on the right. The first one starts open; a question
 * opens on click and closes on a second click.
 *
 * Without `items` it shows the market's home page questions; a service
 * page passes its own questions and heading.
 */
export default function RoseFaq({
  items,
  heading = "Questions riders ask us most",
}: {
  items?: RoseFaqItem[];
  heading?: string;
}) {
  const market = useMarket();
  const brand = useBrand();
  const questions = items ?? homeFaqsFor(market);
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className={styles.section} aria-labelledby='rose-faq-heading'>
      <LayoutWrapper>
        <div className={styles.layout}>
          <div className={styles.left}>
            <div>
              <RosePill text='FAQ' />
              <h2 id='rose-faq-heading' className={styles.heading}>
                {heading}
              </h2>
            </div>

            <div className={styles.card}>
              <div className={styles.faces} aria-hidden='true'>
                {TEAM.map((src) => (
                  <span key={src} className={styles.face}>
                    <Image src={src} alt='' fill sizes='40px' />
                  </span>
                ))}
              </div>
              <p className={styles.cardTitle}>Still have questions?</p>
              <p className={styles.cardText}>
                Our dispatch team can help with pricing, timing and anything
                else about your ride.
              </p>
              <a href={`tel:${brand.phone.tel}`} className={styles.call}>
                Call {brand.phone.display}
              </a>
            </div>
          </div>

          <ul className={styles.list}>
            {questions.map((q, i) => {
              const isOpen = open === i;
              const id = `rose-faq-${i}`;
              return (
                <li
                  key={q.id}
                  className={`${styles.item} ${isOpen ? styles.open : ""}`}
                >
                  <h3 className={styles.question}>
                    <button
                      type='button'
                      className={styles.trigger}
                      aria-expanded={isOpen}
                      aria-controls={id}
                      onClick={() => setOpen(isOpen ? null : i)}
                    >
                      <span className={styles.questionText}>{q.question}</span>
                      <span className={styles.icon} aria-hidden='true'>
                        <svg viewBox='0 0 24 24'>
                          <path d='M12 6v12M6 12h12' />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <div
                    id={id}
                    className={styles.collapse}
                    role='region'
                    inert={!isOpen}
                  >
                    <div className={styles.collapseInner}>
                      <p className={styles.answer}>{q.answer}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </LayoutWrapper>
    </section>
  );
}
