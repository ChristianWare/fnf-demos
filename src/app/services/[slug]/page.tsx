import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { servicesData } from "@/lib/services";
import { serviceDetailBySlug } from "@/lib/serviceDetails";
import { getMarket } from "@/lib/market";
import { BUSINESS_REF } from "@/lib/schema";
import ServiceDetail from "@/components/ServiceDetailPage/ServiceDetail";
import FaqSection from "@/components/HomePage/FaqSection/FaqSection";
import FinalCta from "@/components/HomePage/FinalCta/FinalCta";
import { getDesign } from "@/lib/design";
import RoseHowItWorks from "@/designs/rose/RoseHowItWorks/RoseHowItWorks";
import RoseFaq from "@/designs/rose/RoseFaq/RoseFaq";
import RoseBlog from "@/designs/rose/RoseBlog/RoseBlog";
import RoseFinalCta from "@/designs/rose/RoseFinalCta/RoseFinalCta";

type Params = { slug: string };

export function generateStaticParams() {
  return servicesData.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = serviceDetailBySlug(slug, await getMarket());
  if (!data) return { title: "Not found" };
  return {
    title: { absolute: data.meta.title },
    description: data.meta.description,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const [market, design] = await Promise.all([getMarket(), getDesign()]);
  const data = serviceDetailBySlug(slug, market);
  if (!data) notFound();
  const faqItems = data.faqs.map((f, i) => ({
    id: i,
    question: f.q,
    answer: f.a,
  }));
  const faqHeading = `Questions about ${data.title.toLowerCase()}`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    about: BUSINESS_REF,
    mainEntity: data.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ServiceDetail data={data} mark={market.stateCode} />
      {design === "rose" ? (
        // Rosé: how it works, its own FAQ (this service's questions), blog
        // and closing CTA
        <>
          <RoseHowItWorks />
          {faqItems.length > 0 && (
            <RoseFaq items={faqItems} heading={faqHeading} />
          )}
          <RoseBlog market={market} />
          <RoseFinalCta />
        </>
      ) : (
        <>
          {faqItems.length > 0 && (
            <FaqSection heading={faqHeading} items={faqItems} />
          )}
          <FinalCta />
        </>
      )}
    </main>
  );
}
