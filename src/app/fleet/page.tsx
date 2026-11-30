import type { Metadata } from "next";
import FleetHero from "@/components/FleetPage/FleetHero/FleetHero";
import FleetList from "@/components/FleetPage/FleetList/FleetList";
import FaqSection from "@/components/HomePage/FaqSection/FaqSection";
import BlogSection from "@/components/HomePage/BlogSection/BlogSection";
import FinalCta from "@/components/HomePage/FinalCta/FinalCta";
import { getMarket } from "@/lib/market";
import { getBrand } from "@/lib/brand";
import { fleetFor, FLEET_QUESTIONS } from "@/lib/fleetDetails";
import { getFleetRatesBySlug } from "@/lib/booking/publicRates";
import { HOURLY_MIN_HOURS } from "@/lib/booking/rules";
import { fleetFrom } from "@/lib/fleetPricing";

// Prices come from Admin → Vehicle Categories.
export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const [brand, market] = await Promise.all([getBrand(), getMarket()]);
  const names = fleetFor(market).map((v) => v.name.toLowerCase());
  return {
    title: "Fleet",
    description: `The ${brand.name} fleet in ${market.city}: ${names.join(", ")}, detailed before every ride.`,
    alternates: { canonical: "/fleet" },
  };
}

export default async function Page() {
  const [market, rates] = await Promise.all([
    getMarket(),
    getFleetRatesBySlug(),
  ]);
  const fleet = fleetFor(market);
  const vehicles = fleet.map((v) => {
    const r = rates.get(v.slug);
    const hours = r?.hourlyMinHours ?? HOURLY_MIN_HOURS;
    return {
      slug: v.slug,
      name: v.name,
      model: v.specs.find((s) => s.label === "Class")?.value ?? v.vehicleClass,
      tag: v.bestFor[0] ?? v.vehicleClass,
      from: fleetFrom(r),
      bestFor: v.bestFor[1] ?? v.bestFor[0] ?? "",
      minimum: `${hours} hr${hours === 1 ? "" : "s"}`,
      seats: v.passengers,
      bags: v.luggage,
      feature: v.extra.value,
      image: v.image.src,
    };
  });

  return (
    <main>
      <FleetHero vehicles={fleet.map((v) => v.name)} />
      <FleetList vehicles={vehicles} />
      <FaqSection
        heading='Questions about the fleet'
        items={FLEET_QUESTIONS.map((q, i) => ({
          id: i,
          question: q.question,
          answer: q.answer,
        }))}
      />
      <BlogSection />
      <FinalCta />
    </main>
  );
}
