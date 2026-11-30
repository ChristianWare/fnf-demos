import Nav from "@/components/shared/Nav/Nav";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import styles from "./ServicesHero.module.css";

const WORDS = [
  "No",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
];

export default function ServicesHero({ count }: { count: number }) {
  return (
    <section className={styles.section} aria-labelledby='services-hero-heading'>
      {/* Light hero, so the nav uses dark text */}
      <Nav variant='dark' />

      <LayoutWrapper paddingNone='paddingNone'>
        <div className={styles.content}>
          <span className={styles.tag}>Services</span>

          <div className={styles.row}>
            <h1 id='services-hero-heading' className={styles.heading}>
              Every ride, handled the same way.
            </h1>
            <p className={styles.intro}>
              {WORDS[count] ?? count} services, one standard: a professional
              chauffeur, a spotless car and the price shown before you book.
            </p>
          </div>
        </div>
      </LayoutWrapper>
    </section>
  );
}
