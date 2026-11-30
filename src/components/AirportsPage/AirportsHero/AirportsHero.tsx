import Link from "next/link";
import Image from "next/image";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import Button from "@/components/shared/Button/Button";
import CornerArrow from "@/components/shared/icons/CornerArrow/CornerArrow";
import Nav from "@/components/shared/Nav/Nav";
import HeroClock from "@/components/HomePage/Hero/HeroClock";
import { AIRPORT_FREE_WAIT_MINUTES } from "@/lib/booking/rules";
import { VIDEOS } from "@/lib/videos";
import { airportBookHref, type Market } from "@/markets";
import styles from "./AirportsHero.module.css";

const CHAUFFEURS = ["/img1.png", "/img2.png", "/img3.webp"];

/** Three of the market's airports (each opens the booking tool with it
 *  picked), then private aviation further down the page. */
const links = (market: Market) => [
  ...market.airports.slice(0, 3).map((a, i) => ({
    n: `/00${i + 1}`,
    label: `${a.shortName} (${a.code})`,
    href: airportBookHref(a),
  })),
  { n: "/004", label: "Private aviation", href: "/airports#private-aviation" },
];

export default function AirportsHero({
  market,
  brandName,
  basedIn,
}: {
  market: Market;
  brandName: string;
  basedIn: string;
}) {
  const LINKS = links(market);
  return (
    <section className={styles.section} aria-labelledby='airports-hero-heading'>
      {/* Transparent nav over the video */}
      <Nav variant='overlay' />

      {/* Background video */}
      <video
        className={styles.video}
        src={VIDEOS.airports.src}
        poster={VIDEOS.airports.poster}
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
              <h1 id='airports-hero-heading' className={styles.heading}>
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
                  Flight tracking on every booking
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
                We cover every airport in {market.region} and the private
                terminals around them. Flight tracking is on every booking, and
                your first {AIRPORT_FREE_WAIT_MINUTES} minutes after landing are
                free.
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
