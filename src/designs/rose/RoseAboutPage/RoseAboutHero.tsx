import Image from "next/image";
import type { Market } from "@/markets";
import RoseNav from "../RoseNav/RoseNav";
import RosePill from "../RosePill/RosePill";
import styles from "./RoseAboutPage.module.css";

/**
 * The Rosé About hero: a photo filling the whole screen with the heading
 * near the bottom, like the Rosé services hero. It stays put while the rest
 * of the page scrolls up over it (.over in the CSS).
 */
export default function RoseAboutHero({
  market,
  brandName,
}: {
  market: Market;
  brandName: string;
}) {
  return (
    <section className={styles.hero} aria-labelledby='about-hero-heading'>
      <RoseNav />
      <Image
        src='/images/Sprinter/pexels-charlotteblackcarservice-36377060.jpg'
        alt='A black Sprinter van outside a glass office tower'
        fill
        priority
        sizes='100vw'
        className={styles.heroImage}
      />
      <div className={styles.heroShade} aria-hidden='true' />
      <div className={styles.heroContent}>
        <RosePill text='About us' tone='dark' />
        <h1 id='about-hero-heading' className={styles.heroHeading}>
          Built for the rides
          <br />
          other companies miss
        </h1>
        <p className={styles.heroIntro}>
          {brandName} is a locally owned chauffeured car service in{" "}
          {market.city}. We drive {market.copy.aboutDrive}.
        </p>
      </div>
    </section>
  );
}
