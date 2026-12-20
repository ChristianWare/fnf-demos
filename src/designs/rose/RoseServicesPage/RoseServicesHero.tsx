import Image from "next/image";
import RoseNav from "../RoseNav/RoseNav";
import RosePill from "../RosePill/RosePill";
import styles from "./RoseServicesPage.module.css";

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

/**
 * The Rosé services page hero: a photo filling the whole screen with the
 * heading near the bottom. It stays put while the rest of the page scrolls
 * up over it (see .over in the CSS).
 */
export default function RoseServicesHero({ count }: { count: number }) {
  return (
    <section className={styles.hero} aria-labelledby='services-hero-heading'>
      <RoseNav />
      <Image
        src='/images/other/aboutHeroii.jpg'
        alt='A chauffeur driving a passenger in a black SUV'
        fill
        priority
        sizes='100vw'
        className={styles.heroImage}
      />
      <div className={styles.heroShade} aria-hidden='true' />
      <div className={styles.heroContent}>
        <RosePill text='Services' tone='dark' />
        <h1 id='services-hero-heading' className={styles.heroHeading}>
          Every ride, handled
          <br />
          the same way
        </h1>
        <p className={styles.heroIntro}>
          {WORDS[count] ?? count} services, one standard: a professional
          chauffeur, a spotless car and the price shown before you book.
        </p>
      </div>
    </section>
  );
}
