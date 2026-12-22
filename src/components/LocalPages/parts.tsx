import styles from "./LocalPages.module.css";

/** A section's label, heading and intro, as on the services page. */
export function SectionHead({
  tag,
  heading,
  intro,
  id,
}: {
  tag: string;
  heading: string;
  intro?: string;
  id: string;
}) {
  return (
    <div className={styles.head}>
      <span className={styles.tag}>{tag}</span>
      <h2 id={id} className={`${styles.heading} h3`}>
        {heading}
      </h2>
      {intro && <p className={styles.intro}>{intro}</p>}
    </div>
  );
}

export function Arrow() {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true'>
      <path d='M5 12h13M13 6l6 6-6 6' />
    </svg>
  );
}

/** The two faq lists take { id, question, answer }. */
export function faqItems(list: { q: string; a: string }[]) {
  return list.map((f, i) => ({ id: i, question: f.q, answer: f.a }));
}

/** FAQPage schema for a page's questions. */
export function faqSchema(list: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: list.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
