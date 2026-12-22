import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import PageHero from "@/components/shared/PageHero/PageHero";
import FaqSection from "@/components/HomePage/FaqSection/FaqSection";
import FinalCta from "@/components/HomePage/FinalCta/FinalCta";
import RoseFaq from "@/designs/rose/RoseFaq/RoseFaq";
import RoseFinalCta from "@/designs/rose/RoseFinalCta/RoseFinalCta";
import {
  Arrow,
  SectionHead,
  faqItems,
  faqSchema,
} from "@/components/LocalPages/parts";
import styles from "@/components/LocalPages/LocalPages.module.css";
import { getMarket } from "@/lib/market";
import { getBrand } from "@/lib/brand";
import { getDesign } from "@/lib/design";
import { AIRPORT_FREE_WAIT_MINUTES } from "@/lib/booking/rules";
import { airportBookHref, andList, type Market } from "@/markets";

export async function generateMetadata(): Promise<Metadata> {
  const [brand, market] = await Promise.all([getBrand(), getMarket()]);
  return {
    title: `Service Areas | ${market.city} Car Service`,
    description: `Where ${brand.name} picks up: ${andList(
      market.areas.map((a) => a.name),
    )}, the airports and day trips across ${market.region}.`,
    alternates: { canonical: "/locations" },
  };
}

/** Questions built from the market's own areas and airports, so they only
 *  say what the cards above them say. */
function locationFaqs(market: Market) {
  const [main] = market.airports;
  const busiest = market.areas.find((a) => a.tag) ?? market.areas[1];
  const trips = andList(market.copy.roadTrips.map((t) => t.name));
  return [
    {
      q: `Do you pick up outside ${market.city}?`,
      a: `Yes. We pick up across ${market.region}, including ${andList(
        market.areas.map((a) => a.name),
      )}, and drive day trips to ${trips}.`,
    },
    ...(main && busiest
      ? [
          {
            q: `How long is the ride from ${main.shortName} to ${busiest.name}?`,
            a: `About ${busiest.fromAirport} without traffic. Your chauffeur tracks your flight, and the first ${AIRPORT_FREE_WAIT_MINUTES} minutes after you land are free.`,
          },
        ]
      : []),
    {
      q: "Does the price change from one area to another?",
      a: "Your price comes from the distance and the vehicle, and you see it before you book. It doesn't change with traffic or demand: no surge pricing.",
    },
    {
      q: "Which airports do you serve?",
      a: `${andList(
        market.airports.map((a) => `${a.shortName} (${a.code})`),
      )}, with flight tracking on every pickup.`,
    },
  ];
}

export default async function Page() {
  const [market, brand, design] = await Promise.all([
    getMarket(),
    getBrand(),
    getDesign(),
  ]);
  const rose = design === "rose";
  const [main] = market.airports;
  const labels = market.areaLabels ?? {
    airport: main ? `From ${main.shortName}` : "From the airport",
    center: `From ${market.center}`,
  };
  const faqs = locationFaqs(market);
  const trips = andList(market.copy.roadTrips.map((t) => t.name));

  return (
    <main>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "ItemList",
              name: `Areas ${brand.name} serves`,
              itemListElement: market.areas.map((a, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: a.name,
              })),
            },
            faqSchema(faqs),
          ]),
        }}
      />

      <PageHero
        id='locations-heading'
        tag='Locations'
        heading={`Car service across ${market.region}`}
        intro={`Home base is ${market.city}, but we pick up all over ${market.region} every day, at every airport, with day trips to ${trips}.`}
      />

      {/* ── Areas ── */}
      <section className={styles.section} aria-labelledby='areas-heading'>
        <LayoutWrapper paddingNone='paddingNone'>
          <SectionHead
            id='areas-heading'
            tag='Areas we serve'
            heading={`${market.areas.length} areas, one standard`}
            intro='The same chauffeurs, cars and upfront prices wherever you are. Drive times are without traffic.'
          />
          <ul className={styles.grid}>
            {market.areas.map((a, i) => (
              <li key={a.name}>
                <article className={styles.card}>
                  <div className={styles.cardTop}>
                    <span className={styles.num}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {a.tag && <span className={styles.chip}>{a.tag}</span>}
                  </div>
                  <h3 className={styles.cardTitle}>{a.name}</h3>
                  <p className={styles.cardCopy}>{a.copy}</p>
                  <div className={styles.stats}>
                    <div className={styles.stat}>
                      <span className={styles.statLabel}>{labels.airport}</span>
                      <span className={styles.statValue}>{a.fromAirport}</span>
                    </div>
                    <div className={styles.stat}>
                      <span className={styles.statLabel}>{labels.center}</span>
                      <span className={styles.statValue}>{a.fromCenter}</span>
                    </div>
                  </div>
                  <Link href='/book' className={styles.cardLink}>
                    Book a ride in {a.name}
                    <Arrow />
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        </LayoutWrapper>
      </section>

      {/* ── The city ── */}
      <section className={styles.section} aria-label={market.city}>
        <LayoutWrapper paddingNone='paddingNone'>
          <div className={styles.photo}>
            <Image
              src={market.images.hero.src}
              alt={market.images.hero.alt}
              fill
              sizes='100vw'
              className={styles.photoImg}
            />
            <span className={styles.caption}>{market.label}</span>
          </div>
        </LayoutWrapper>
      </section>

      {/* ── Airports ── */}
      <section
        className={`${styles.section} ${styles.alt}`}
        aria-labelledby='loc-airports-heading'
      >
        <LayoutWrapper paddingNone='paddingNone'>
          <SectionHead
            id='loc-airports-heading'
            tag='Airports'
            heading={`Every airport in ${market.region}`}
            intro={`Flight tracking on every pickup, and the first ${AIRPORT_FREE_WAIT_MINUTES} minutes after you land are free.`}
          />
          <ul className={styles.rows}>
            {market.airports.map((a) => (
              <li key={a.code} className={styles.row}>
                <span className={styles.code}>{a.code}</span>
                <span>
                  <span className={styles.rowTitle}>{a.shortName}</span>
                  <span className={styles.rowMeta}>{a.name}</span>
                </span>
                <span className={styles.rowTime}>{a.meta[1]}</span>
                <Link href={airportBookHref(a)} className={styles.rowLink}>
                  Book a pickup
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </LayoutWrapper>
      </section>

      {/* ── Day trips ── */}
      <section className={styles.section} aria-labelledby='loc-trips-heading'>
        <LayoutWrapper paddingNone='paddingNone'>
          <SectionHead
            id='loc-trips-heading'
            tag='Day trips'
            heading={market.copy.getaway.eyebrow}
            intro={`${market.copy.getaway.lead} Book by the hour and your chauffeur waits while you explore.`}
          />
          <ul className={`${styles.grid} ${styles.grid4}`}>
            {market.copy.roadTrips.map((t, i) => (
              <li key={t.name}>
                <article className={`${styles.card} ${styles.plain}`}>
                  <span className={styles.num}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className={styles.cardTitle}>{t.name}</h3>
                  <p className={styles.cardCopy}>{t.copy}</p>
                  <Link href='/services/day-trips' className={styles.cardLink}>
                    Plan a day trip
                    <Arrow />
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        </LayoutWrapper>
      </section>

      {rose ? (
        <>
          <RoseFaq
            items={faqItems(faqs)}
            heading={`Questions about where we drive`}
          />
          <RoseFinalCta />
        </>
      ) : (
        <>
          <FaqSection
            items={faqItems(faqs)}
            heading='Questions about where we drive'
          />
          <FinalCta />
        </>
      )}
    </main>
  );
}
