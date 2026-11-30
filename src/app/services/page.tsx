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

export async function generateMetadata(): Promise<Metadata> {
  const [brand, market] = await Promise.all([getBrand(), getMarket()]);
  return {
    title: "Services",
    description: `Airport transfers, corporate travel, hourly chauffeur, weddings and events from ${brand.name} in ${market.city}, with the price shown before you book.`,
    alternates: { canonical: "/services" },
  };
}

export default async function Page() {
  const [market, brand] = await Promise.all([getMarket(), getBrand()]);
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
