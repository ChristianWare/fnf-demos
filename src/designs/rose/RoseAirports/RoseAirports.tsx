import Image from "next/image";
import Link from "next/link";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import { AIRPORT_FREE_WAIT_MINUTES } from "@/lib/booking/rules";
import { airportBookHref, airportPhoto, type Market } from "@/markets";
import RosePill from "../RosePill/RosePill";
import styles from "./RoseAirports.module.css";

/**
 * The Rosé home page's airports: the market's airports as tall photo
 * cards with the code on a pill, the name, one fact and an arrow. Each
 * opens the booking tool with that airport picked.
 */
export default function RoseAirports({ market }: { market: Market }) {
  const airports = market.airports.map((a, i) => ({
    code: a.code,
    name: a.name.replace(/ International Airport$| Airport$/, ""),
    fact: a.meta[1],
    href: airportBookHref(a),
    photo: airportPhoto(market, i),
  }));

  return (
    <section className={styles.section} aria-labelledby='rose-airports-heading'>
      <LayoutWrapper>
        <div className={styles.top}>
          <RosePill text='Airports' />
          <h2 id='rose-airports-heading' className={styles.heading}>
            Every {market.city} airport, covered
          </h2>
          <p className={styles.intro}>
            We track every flight and move your pickup to match, so a delay
            never costs you extra.
          </p>
          <ul className={styles.chips}>
            <li>
              {airports.length} airport{airports.length === 1 ? "" : "s"}
            </li>
            <li>Flight tracking</li>
            <li>{AIRPORT_FREE_WAIT_MINUTES} min free wait</li>
          </ul>
        </div>

        <ul className={styles.grid}>
          {airports.map((a) => (
            <li key={a.code} className={styles.item}>
              <Link href={a.href} className={styles.card}>
                <span className={styles.photo}>
                  <Image
                    src={a.photo.src}
                    alt={a.photo.alt}
                    fill
                    sizes='(max-width: 568px) 100vw, (max-width: 968px) 50vw, 25vw'
                    className={styles.image}
                  />
                  <span className={styles.shade} aria-hidden='true' />
                  <span className={styles.code}>{a.code}</span>
                </span>
                <span className={styles.info}>
                  <span className={styles.text}>
                    <span className={styles.name}>{a.name}</span>
                    <span className={styles.fact}>{a.fact}</span>
                  </span>
                  <span className={styles.arrow} aria-hidden='true'>
                    <svg viewBox='0 0 24 24'>
                      <path d='M7 17 17 7M9 7h8v8' />
                    </svg>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.more}>
          <Link href='/airports' className={styles.moreLink}>
            All airports
          </Link>
        </div>
      </LayoutWrapper>
    </section>
  );
}
