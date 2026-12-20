import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE } from "@/config/site";
import { BUSINESS_REF } from "@/lib/schema";
import { fleetData } from "@/lib/data";
import { fleetFor, fleetVehicleBySlug } from "@/lib/fleetDetails";
import { getMarket } from "@/lib/market";
import { getBrand } from "@/lib/brand";
import { getFleetRates, getFleetRatesBySlug } from "@/lib/booking/publicRates";
import FleetDetail from "@/components/FleetDetailPage/FleetDetail";
import FaqSection from "@/components/HomePage/FaqSection/FaqSection";
import FinalCta from "@/components/HomePage/FinalCta/FinalCta";
import { getDesign } from "@/lib/design";
import RoseFleetDetail from "@/designs/rose/RoseFleetDetail/RoseFleetDetail";
import RoseHowItWorks from "@/designs/rose/RoseHowItWorks/RoseHowItWorks";
import RoseFaq from "@/designs/rose/RoseFaq/RoseFaq";
import RoseFinalCta from "@/designs/rose/RoseFinalCta/RoseFinalCta";

// Prices come from Admin → Vehicle Categories. Saving a category refreshes
// these pages right away; this is the fallback refresh.
export const revalidate = 3600;

type Params = { slug: string };

export function generateStaticParams() {
  return fleetData.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const v = fleetVehicleBySlug(slug, await getMarket());
  if (!v) return { title: "Not found" };
  return {
    title: { absolute: v.meta.title },
    description: v.meta.description,
    alternates: { canonical: `/fleet/${slug}` },
  };
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const [market, brand, design] = await Promise.all([
    getMarket(),
    getBrand(),
    getDesign(),
  ]);
  const v = fleetVehicleBySlug(slug, market);
  if (!v) notFound();
  const [rates, allRates] = await Promise.all([
    getFleetRates(v.slug),
    getFleetRatesBySlug(),
  ]);
  const hourly =
    rates && !rates.callForPricing && rates.hourlyRateCents
      ? rates.hourlyRateCents / 100
      : null;

  const faqHeading = `Questions about the ${v.short}`;
  const faqItems = v.faqs.map((f, i) => ({
    id: i,
    question: f.q,
    answer: f.a,
  }));

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Vehicle",
      name: v.name,
      description: v.about,
      vehicleConfiguration: v.vehicleClass,
      seatingCapacity: v.passengers,
      url: `${SITE.url}/fleet/${v.slug}`,
      ...(hourly && {
        offers: {
          "@type": "Offer",
          priceCurrency: "USD",
          price: hourly,
          unitText: "per hour",
          seller: BUSINESS_REF,
        },
      }),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: v.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Fleet",
          item: `${SITE.url}/fleet`,
        },
        { "@type": "ListItem", position: 2, name: v.name },
      ],
    },
  ];

  return (
    <main>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {design === "rose" ? (
        // Rosé: the same page in Rosé, then how it works, this vehicle's
        // questions and the closing CTA
        <>
          <RoseFleetDetail
            vehicle={v}
            fleet={fleetFor(market)}
            rates={rates}
            allRates={allRates}
            phone={brand.phone}
          />
          <RoseHowItWorks />
          {faqItems.length > 0 && (
            <RoseFaq items={faqItems} heading={faqHeading} />
          )}
          <RoseFinalCta />
        </>
      ) : (
        <>
          <FleetDetail
            vehicle={v}
            fleet={fleetFor(market)}
            rates={rates}
            allRates={allRates}
            phone={brand.phone}
          />
          <FaqSection heading={faqHeading} items={faqItems} />
          <FinalCta />
        </>
      )}
    </main>
  );
}
