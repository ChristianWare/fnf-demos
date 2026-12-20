import type { Metadata } from "next";
import ServicesHero from "@/components/ServicesPage/ServicesHero/ServicesHero";
import ServicesList from "@/components/ServicesPage/ServicesList/ServicesList";
import WhyChooseUs from "@/components/HomePage/WhyChooseUs/WhyChooseUs";
import OurStandards from "@/components/AboutPage/OurStandards/OurStandards";
import FinalCta from "@/components/HomePage/FinalCta/FinalCta";
import FaqSection from "@/components/HomePage/FaqSection/FaqSection";
import BlogSection from "@/components/HomePage/BlogSection/BlogSection";
import { getMarket } from "@/lib/market";
import { getBrand } from "@/lib/brand";
import { servicesFor } from "@/lib/services";
import { serviceDetailsFor } from "@/lib/serviceDetails";
import { getDesign } from "@/lib/design";
import RoseServicesHero from "@/designs/rose/RoseServicesPage/RoseServicesHero";
import RoseServicesGrid from "@/designs/rose/RoseServicesPage/RoseServicesGrid";
import RoseFaq from "@/designs/rose/RoseFaq/RoseFaq";
import RoseBlog from "@/designs/rose/RoseBlog/RoseBlog";
import RoseFinalCta from "@/designs/rose/RoseFinalCta/RoseFinalCta";
import roseStyles from "@/designs/rose/RoseServicesPage/RoseServicesPage.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const [brand, market] = await Promise.all([getBrand(), getMarket()]);
  return {
    title: "Services",
    description: `Airport transfers, corporate travel, hourly chauffeur, weddings and events from ${brand.name} in ${market.city}, with the price shown before you book.`,
    alternates: { canonical: "/services" },
  };
}

export default async function Page() {
  const [market, brand, design] = await Promise.all([
    getMarket(),
    getBrand(),
    getDesign(),
  ]);
  const details = serviceDetailsFor(market);
  const services = servicesFor(market).map((s) => {
    const d = details.find((x) => x.slug === s.slug);
    return {
      slug: s.slug,
      title: s.title,
      description: s.copy,
      tags: d?.tags.slice(0, 4) ?? [],
      image: d?.heroImage ?? "/img7.jpg",
      alt: d?.heroAlt ?? s.title,
      position: d?.heroPosition,
    };
  });

  if (design === "rose") {
    return (
      <main>
        <RoseServicesHero count={services.length} />
        {/* Everything below scrolls up over the hero */}
        <div className={roseStyles.over}>
          <RoseServicesGrid
            services={services.map((s) => ({
              slug: s.slug,
              title: s.title,
              description: s.description,
              badge: s.tags[0] ?? "",
              image: s.image,
              alt: s.alt,
              position: s.position,
            }))}
          />
          <RoseFaq />
          <RoseBlog market={market} />
          <RoseFinalCta />
        </div>
      </main>
    );
  }

  return (
    <main>
      <ServicesHero count={services.length} />
      <ServicesList services={services} />
      <WhyChooseUs />
      <OurStandards phoneTel={brand.phone.tel} />
      <FaqSection />
      <BlogSection />
      <FinalCta />
    </main>
  );
}
