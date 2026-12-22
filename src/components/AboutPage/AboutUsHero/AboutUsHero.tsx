import Link from "next/link";
import Image from "next/image";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import Button from "@/components/shared/Button/Button";
import CornerArrow from "@/components/shared/icons/CornerArrow/CornerArrow";
import Nav from "@/components/shared/Nav/Nav";
import HeroClock from "@/components/HomePage/Hero/HeroClock";
import { cloudinaryPoster, cloudinaryVideo } from "@/lib/videos";
import type { Market } from "@/markets";
import styles from "./AboutUsHero.module.css";

const LINKS = [
  { n: "/001", label: "Our fleet", href: "/fleet" },
  { n: "/002", label: "Airports we serve", href: "/airports" },
  { n: "/003", label: "Corporate accounts", href: "/corporate-accounts" },
  { n: "/004", label: "Contact dispatch", href: "/contact" },
];

const CHAUFFEURS = ["/img1.png", "/img2.png", "/img3.webp"];

export default function AboutUsHero({
  market,
  brandName,
  basedIn,
}: {
  market: Market;
  brandName: string;
  /** "Phoenix, AZ": the office's city, or the market's. */
  basedIn: string;
}) {
  return (
    <section className={styles.section} aria-labelledby='about-hero-heading'>
      {/* Transparent nav over the video */}
      <Nav variant='overlay' />

      {/* Background video: the market's home hero video (src/markets) */}
      <video
        className={styles.video}
        src={cloudinaryVideo(market.video)}
        poster={cloudinaryPoster(market.video)}
        autoPlay
        muted
        loop
        playsInline
        preload='metadata'
        aria-hidden='true'
      />
      <div className={styles.overlay} aria-hidden='true' />
      <div className={styles.centerLine} aria-hidden='true' />

      <LayoutWrapper>
        <div className={styles.content}>
          <div className={styles.grid}>
            {/* ── Left: headline + CTA ── */}
            <div className={styles.left}>
              <h1 id='about-hero-heading' className={styles.heading}>
                Built for the Rides Other Companies Miss
              </h1>
              <div className={styles.btnContainer}>
                <Button
                  href='/book'
                  text='Book a ride'
                  btnType='whiteMain'
                  arrow
                />
              </div>
            </div>

            {/* ── Right: quick links + subhead ── */}
            <div className={styles.right}>
              <div className={styles.rightTop}>
                <p className={styles.eyebrow}>
                  <svg
                    className={styles.sparkle}
                    viewBox='0 0 16 16'
                    aria-hidden='true'
                  >
                    <path
                      d='M8 0c.4 4.2 3.8 7.6 8 8-4.2.4-7.6 3.8-8 8-.4-4.2-3.8-7.6-8-8 4.2-.4 7.6-3.8 8-8Z'
                      fill='currentColor'
                    />
                  </svg>
                  {market.copy.licensed}
                </p>

                <ul className={styles.services}>
                  {LINKS.map((s) => (
                    <li key={s.n}>
                      <Link href={s.href} className={styles.serviceLink}>
                        <span className={styles.serviceNum}>{s.n}</span>
                        <span
                          className={styles.serviceRule}
                          aria-hidden='true'
                        />
                        <span className={styles.serviceLabel}>{s.label}</span>
                        <CornerArrow className={styles.serviceArrow} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <p className={styles.copy}>
                {brandName} is a locally owned chauffeured car service in{" "}
                {market.city}. We drive {market.copy.aboutDrive}.
              </p>
            </div>
          </div>

          {/* ── Bottom bar ── */}
          <div className={styles.bottomBar}>
            <div className={styles.bottomLeft}>
              <div className={styles.barcode} aria-hidden='true' />

              <div className={styles.team}>
                <ul className={styles.avatars}>
                  {CHAUFFEURS.map((src) => (
                    <li key={src} className={styles.avatar}>
                      <Image
                        src={src}
                        alt={`${brandName} chauffeur`}
                        fill
                        sizes='44px'
                        className={styles.avatarImg}
                      />
                    </li>
                  ))}
                </ul>
                <div className={styles.teamText}>
                  <span className={styles.teamTitle}>Chauffeurs</span>
                  <span className={styles.teamSub}>#On call 24/7</span>
                </div>
              </div>
            </div>

            <div className={styles.location}>
              <span className={styles.locationLabel}>Based in {basedIn}</span>
              <HeroClock className={styles.clock} timeZone={market.timeZone} />
            </div>
          </div>
        </div>
      </LayoutWrapper>
    </section>
  );
}
