import type { Metadata } from "next";
import Script from "next/script";
import { googleMapsSrc } from "@/lib/googleMaps";
import { getBookingWidgetData } from "@/lib/booking/widgetData";
import { getMarket, getPhotos } from "@/lib/market";
import { getBrand, officeCity } from "@/lib/brand";
import { fleetFor } from "@/lib/fleetDetails";
import { homeFaqsFor } from "@/lib/homeFaqs";
import { BUSINESS_REF } from "@/lib/schema";
import { getCompanySettings } from "../../actions/admin/companySettings";
import Hero from "@/components/HomePage/Hero/Hero";
import HeroStage from "@/components/HomePage/HeroStage/HeroStage";
import AboutIntro from "@/components/HomePage/AboutIntro/AboutIntro";
import ServicesSection from "@/components/HomePage/ServicesSection/ServicesSection";
import HowItWorks from "@/components/HomePage/HowItWorks/HowItWorks";
import FleetTeaser from "@/components/HomePage/FleetTeaser/FleetTeaser";
import AirportsSection from "@/components/HomePage/AirportsSection/AirportsSection";
import WhyChooseUs from "@/components/HomePage/WhyChooseUs/WhyChooseUs";
import Testimonials from "@/components/HomePage/Testimonials/Testimonials";
import Promises from "@/components/HomePage/Promises/Promises";
import FaqSection from "@/components/HomePage/FaqSection/FaqSection";
import BlogSection from "@/components/HomePage/BlogSection/BlogSection";
import FinalCta from "@/components/HomePage/FinalCta/FinalCta";
import AreasWeServe from "@/components/AboutPage/AreasWeServe/AreasWeServe";
import RoseHero from "@/designs/rose/RoseHero/RoseHero";
import RoseAboutIntro from "@/designs/rose/RoseAboutIntro/RoseAboutIntro";
import RoseServices from "@/designs/rose/RoseServices/RoseServices";
import RoseHowItWorks from "@/designs/rose/RoseHowItWorks/RoseHowItWorks";
import RoseFleet from "@/designs/rose/RoseFleet/RoseFleet";
import RoseWhyUs from "@/designs/rose/RoseWhyUs/RoseWhyUs";
import RoseAirports from "@/designs/rose/RoseAirports/RoseAirports";
import RoseTestimonials from "@/designs/rose/RoseTestimonials/RoseTestimonials";
import RoseFaq from "@/designs/rose/RoseFaq/RoseFaq";
import RoseBlog from "@/designs/rose/RoseBlog/RoseBlog";
import RoseFinalCta from "@/designs/rose/RoseFinalCta/RoseFinalCta";
import { getDesign } from "@/lib/design";
import styles from "./page.module.css";

// The title and description are the layout's: the operator's name, and
// the market's city and hero line.
export const metadata: Metadata = {};

export default async function Page() {
  const [widget, market, brand, photos, settings, design] = await Promise.all([
    // Services, vehicles and fees for the instant-quote widget
    getBookingWidgetData(),
    getMarket(),
    getBrand(),
    getPhotos(),
    getCompanySettings().catch(() => null),
    getDesign(),
  ]);

  // The four vehicles that slide together in "Our fleet".
  const teaser = fleetFor(market)
    .slice(0, 4)
    .map((v) => ({
      name: v.name,
      seats: v.passengers,
      bags: v.luggage,
      blurb: v.intro,
      image: v.image.src,
      href: `/fleet/${v.slug}`,
    }));

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    about: BUSINESS_REF,
    mainEntity: homeFaqsFor(market).map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <main className={styles.main}>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* Google Maps for address search in the quote widget */}
      <Script
        id='google-maps'
        src={googleMapsSrc()}
        data-google-maps='1'
        strategy='lazyOnload'
      />

      {design === "rose" ? (
        // Rosé: its own hero (it pins itself while it animates), then the
        // rest of the page as usual. Its other sections come next.
        <RoseHero market={market} widget={widget} />
      ) : (
        // Classic: the hero stays pinned to the screen...
        <HeroStage className={styles.heroStage}>
          <Hero
            widget={widget}
            market={market}
            brandName={brand.name}
            basedIn={officeCity(settings?.officeCity, market)}
          />
        </HeroStage>
      )}

      {/* ...and everything after it scrolls up over the top. */}
      <div
        className={design === "rose" ? styles.afterRoseHero : styles.overHero}
      >
        {design === "rose" ? (
          <RoseAboutIntro market={market} photo={photos.home} />
        ) : (
          <AboutIntro photo={photos.home} />
        )}
        {design === "rose" ? (
          <RoseServices market={market} />
        ) : (
          <ServicesSection market={market} brandName={brand.name} />
        )}
        {design === "rose" ? (
          // Rosé: its own sections from here on (no areas or promises)
          <>
            <RoseHowItWorks />
            <RoseFleet market={market} />
            <RoseWhyUs />
            <RoseAirports market={market} />
            <RoseTestimonials market={market} />
            <RoseFaq />
            <RoseBlog market={market} />
            <RoseFinalCta />
          </>
        ) : (
          <>
            <HowItWorks />
            <AreasWeServe market={market} />
            <FleetTeaser vehicles={teaser} />
            <AirportsSection />
            <WhyChooseUs />
            <Testimonials />
            <Promises />
            <FaqSection />
            <BlogSection />
            <FinalCta />
          </>
        )}
      </div>
    </main>
  );
}
