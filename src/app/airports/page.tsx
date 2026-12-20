import type { Metadata } from "next";
import AirportsHero from "@/components/AirportsPage/AirportsHero/AirportsHero";
import AirportsIntro from "@/components/AirportsPage/AirportsIntro/AirportsIntro";
import AirportsServed from "@/components/AirportsPage/AirportsServed/AirportsServed";
import AirportsAviation from "@/components/AirportsPage/AirportsAviation/AirportsAviation";
import AirportMap from "@/components/AirportsPage/AirportMap/AirportMap";
import FaqSection from "@/components/HomePage/FaqSection/FaqSection";
import HeroStage from "@/components/HomePage/HeroStage/HeroStage";
import FinalCta from "@/components/HomePage/FinalCta/FinalCta";
import { getMarket } from "@/lib/market";
import { getBrand, officeCity } from "@/lib/brand";
import { airportBounds, mapAirportsFor } from "@/lib/airportMap";
import { AIRPORT_FREE_WAIT_MINUTES } from "@/lib/booking/rules";
import { airportFaqs, andList, type Market } from "@/markets";
import { getCompanySettings } from "../../../actions/admin/companySettings";
import { getDesign } from "@/lib/design";
import { stateAirportFaqs, stateAirportsFor } from "@/lib/stateAirports";
import RoseAirportsHero from "@/designs/rose/RoseAirportsPage/RoseAirportsHero";
import RoseAirportsServed from "@/designs/rose/RoseAirportsPage/RoseAirportsServed";
import RoseAirportsAviation from "@/designs/rose/RoseAirportsPage/RoseAirportsAviation";
import RoseAirportsDirectory from "@/designs/rose/RoseAirportsPage/RoseAirportsDirectory";
import RoseFaq from "@/designs/rose/RoseFaq/RoseFaq";
import RoseFinalCta from "@/designs/rose/RoseFinalCta/RoseFinalCta";
import styles from "./page.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const [brand, market] = await Promise.all([getBrand(), getMarket()]);
  const title = `${market.city} Airport Car Service | ${brand.name}`;
  const description = `Rides to and from ${andList(
    market.airports.map((a) => a.shortName),
  )}. Flight tracking on every booking, and your first ${AIRPORT_FREE_WAIT_MINUTES} minutes after landing are free.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: "/airports" },
    openGraph: { title, description, url: "/airports" },
  };
}

/** "From the terminals at Sky Harbor and Mesa Gateway to the private jet
 *  ramps at Scottsdale and Deer Valley". */
function mapCopy(market: Market) {
  const names = (kind: string) =>
    andList(
      market.airports.filter((a) => a.kind === kind).map((a) => a.shortName),
    );
  const commercial = names("commercial");
  const privates = names("private");
  const route = [
    commercial ? `From the terminals at ${commercial}` : "",
    privates
      ? `${commercial ? " to" : "From"} the private jet ramps at ${privates}`
      : "",
  ].join("");
  return `${route}, your chauffeur is waiting when you land. Select an airport to zoom in.`;
}

export default async function Page() {
  const [market, brand, settings, design] = await Promise.all([
    getMarket(),
    getBrand(),
    getCompanySettings().catch(() => null),
    getDesign(),
  ]);
  const rose = design === "rose";
  const mapAirports = mapAirportsFor(market);
  // Rosé: every public airport in the market's state, where its state has
  // a directory (src/lib/stateAirports/), with the state's questions first.
  const directory = rose ? stateAirportsFor(market) : null;
  const faqs = [
    ...(directory ? stateAirportFaqs(market, directory) : []),
    ...airportFaqs(market, { freeWaitMinutes: AIRPORT_FREE_WAIT_MINUTES }),
  ].map((f, i) => ({ id: i, question: f.question, answer: f.answer }));

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `Airports in ${market.city}`,
      numberOfItems: market.airports.length,
      itemListElement: market.airports.map((a, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Airport",
          name: a.name,
          iataCode: a.code,
          address: a.address,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

  const schemaTag = (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );

  if (rose)
    return (
      <main>
        {schemaTag}
        <RoseAirportsHero market={market} directory={directory} />
        <RoseAirportsServed market={market} />
        <RoseAirportsAviation market={market} />
        {directory && (
          <RoseAirportsDirectory market={market} directory={directory} />
        )}
        <RoseFaq
          items={faqs}
          heading={`Questions about ${directory ? market.state : market.city} airports`}
        />
        <RoseFinalCta />
      </main>
    );

  return (
    <main className={styles.main}>
      {schemaTag}

      {/* The hero stays pinned to the screen... */}
      <HeroStage className={styles.heroStage}>
        <AirportsHero
          market={market}
          brandName={brand.name}
          basedIn={officeCity(settings?.officeCity, market)}
        />
      </HeroStage>

      {/* ...and the next sections scroll up over it. */}
      <div className={styles.overHero}>
        <AirportsIntro market={market} />
        <AirportsServed market={market} />
        <AirportsAviation market={market} />
        <AirportMap
          airports={mapAirports}
          bounds={airportBounds(mapAirports)}
          region={market.region}
          copy={mapCopy(market)}
        />
        <FaqSection
          heading={`Questions about ${market.city} airports`}
          items={faqs}
        />
        <FinalCta />
      </div>
    </main>
  );
}
