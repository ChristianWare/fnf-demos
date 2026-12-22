import type { Metadata } from "next";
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
import { getFleetRatesBySlug } from "@/lib/booking/publicRates";
import {
  AIRPORT_FREE_WAIT_MINUTES,
  HOURLY_MIN_HOURS,
  usdShort,
} from "@/lib/booking/rules";
import { airportBookHref, andList } from "@/markets";

export async function generateMetadata(): Promise<Metadata> {
  const [brand, market] = await Promise.all([getBrand(), getMarket()]);
  const main = market.airports[0];
  return {
    title: `Popular Routes | ${market.city} Airport & Day Trip Rides`,
    description: `${main ? `${main.shortName} to ${andList(market.areas.slice(0, 3).map((a) => a.name))}, ` : ""}rides across ${market.region} and day trips, with the price set when you book. ${brand.name}.`,
    alternates: { canonical: "/routes" },
  };
}

/** Numbered route rows with a drive time and a book link. */
function Rows({
  list,
  href,
}: {
  list: { name: string; meta: string; time: string }[];
  href: string;
}) {
  return (
    <ul className={styles.rows}>
      {list.map((r, i) => (
        <li key={r.name} className={styles.row}>
          <span className={styles.code}>{String(i + 1).padStart(2, "0")}</span>
          <span>
            <span className={styles.rowTitle}>{r.name}</span>
            <span className={styles.rowMeta}>{r.meta}</span>
          </span>
          <span className={styles.rowTime}>About {r.time}</span>
          <Link href={href} className={styles.rowLink}>
            Book this ride
            <Arrow />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default async function Page() {
  const [market, design, rates] = await Promise.all([
    getMarket(),
    getDesign(),
    getFleetRatesBySlug(),
  ]);
  const rose = design === "rose";
  const main = market.airports[0];

  // The lowest live prices, for the notes above the lists
  const live = [...rates.values()].filter((r) => !r.callForPricing);
  const lowest = (pick: (r: (typeof live)[number]) => number | null) =>
    live
      .map(pick)
      .filter((n): n is number => !!n)
      .sort((a, b) => a - b)[0];
  const airportFrom = lowest((r) => r.airportFromCents);
  const hourlyFrom = lowest((r) => r.hourlyRateCents);

  const airportRoutes = main
    ? market.areas.map((a) => ({
        name: `${a.name} to ${main.shortName}`,
        meta: a.copy,
        time: a.fromAirport,
      }))
    : [];
  const townRoutes = market.areas
    .filter((a) => a.fromCenter !== "Here")
    .map((a) => ({
      name: `${market.center} to ${a.name}`,
      meta: a.copy,
      time: a.fromCenter,
    }));

  const faqs = [
    {
      q: "Does the price go up at rush hour or late at night?",
      a: "No. The price is set when you book and doesn't change with traffic or demand: no surge pricing.",
    },
    ...(main
      ? [
          {
            q: `What if my flight into ${main.shortName} is late?`,
            a: `We track your flight and adjust the pickup. The first ${AIRPORT_FREE_WAIT_MINUTES} minutes after you land are free.`,
          },
        ]
      : []),
    {
      q: "Can I book a route that isn't listed?",
      a: `Yes. These are the rides we drive most. Put any pickup and drop-off in ${market.region} or beyond into the booking tool and you'll see the price before you book.`,
    },
    {
      q: "How do day trips work?",
      a: `Book by the hour, with a ${HOURLY_MIN_HOURS}-hour minimum. Your chauffeur drives you there, waits while you explore and drives you home.`,
    },
  ];

  return (
    <main>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }}
      />

      <PageHero
        id='routes-heading'
        tag='Routes'
        heading={`Popular routes in ${market.city}`}
        intro='Airport runs, rides across town and day trips. The price is set when you book, and it’s the same at 5 am as it is at 5 pm.'
      />

      {main && (
        <section
          className={styles.section}
          aria-labelledby='airport-routes-heading'
        >
          <LayoutWrapper paddingNone='paddingNone'>
            <SectionHead
              id='airport-routes-heading'
              tag='Airport routes'
              heading={`To and from ${main.shortName}`}
              intro={`Flight tracking on every pickup, and the first ${AIRPORT_FREE_WAIT_MINUTES} minutes after you land are free. Drive times are without traffic.`}
            />
            {airportFrom && (
              <p className={styles.note}>
                Airport transfers from {usdShort(airportFrom)}, set when you
                book
              </p>
            )}
            <Rows list={airportRoutes} href={airportBookHref(main)} />
          </LayoutWrapper>
        </section>
      )}

      {townRoutes.length > 0 && (
        <section
          className={`${styles.section} ${styles.alt}`}
          aria-labelledby='town-routes-heading'
        >
          <LayoutWrapper paddingNone='paddingNone'>
            <SectionHead
              id='town-routes-heading'
              tag='Across town'
              heading={`From ${market.center}`}
              intro='Hotels, offices, dinners and nights out: one private ride, door to door.'
            />
            <Rows list={townRoutes} href='/book' />
          </LayoutWrapper>
        </section>
      )}

      <section className={styles.section} aria-labelledby='trip-routes-heading'>
        <LayoutWrapper paddingNone='paddingNone'>
          <SectionHead
            id='trip-routes-heading'
            tag='Day trips'
            heading={market.copy.getaway.heading}
            intro={`Book by the hour, with a ${HOURLY_MIN_HOURS}-hour minimum, and your chauffeur waits while you explore.`}
          />
          {hourlyFrom && (
            <p className={styles.note}>
              By the hour from {usdShort(hourlyFrom)}/hr
            </p>
          )}
          <ul className={`${styles.grid} ${styles.grid4}`}>
            {market.copy.roadTrips.map((t, i) => (
              <li key={t.name}>
                <article className={`${styles.card} ${styles.plain}`}>
                  <span className={styles.num}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className={styles.cardTitle}>
                    {market.city} to {t.name}
                  </h3>
                  <p className={styles.cardCopy}>{t.copy}</p>
                  <Link href='/services/day-trips' className={styles.cardLink}>
                    Plan this trip
                    <Arrow />
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        </LayoutWrapper>
      </section>

      <section
        className={`${styles.section} ${styles.alt}`}
        aria-labelledby='route-pricing-heading'
      >
        <LayoutWrapper paddingNone='paddingNone'>
          <SectionHead
            id='route-pricing-heading'
            tag='How pricing works'
            heading='One price, set before you go'
          />
          <ol className={styles.steps}>
            {[
              {
                title: "Pick your route",
                body: "Your pickup, your drop-off and any stops on the way.",
              },
              {
                title: "See the total",
                body: "The price shows before you book, for the vehicle you choose.",
              },
              {
                title: "No surprises",
                body: "No surge at rush hour, after the game or late at night.",
              },
              {
                title: "Ride",
                body: "Your chauffeur arrives early, and tracks your flight at the airport.",
              },
            ].map((s, i) => (
              <li key={s.title} className={styles.step}>
                <span className={styles.stepNum}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className={styles.cardTitle}>{s.title}</h3>
                <p className={styles.cardCopy}>{s.body}</p>
              </li>
            ))}
          </ol>
        </LayoutWrapper>
      </section>

      {rose ? (
        <>
          <RoseFaq items={faqItems(faqs)} heading='Questions about routes' />
          <RoseFinalCta />
        </>
      ) : (
        <>
          <FaqSection items={faqItems(faqs)} heading='Questions about routes' />
          <FinalCta />
        </>
      )}
    </main>
  );
}
