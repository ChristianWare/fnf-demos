import type { Metadata } from "next";
import Nav from "@/components/shared/Nav/Nav";
import ContactSection from "@/components/ContactPage/ContactSection/ContactSection";
import ContactMarquee from "@/components/ContactPage/ContactMarquee/ContactMarquee";
import WhyChooseUs from "@/components/HomePage/WhyChooseUs/WhyChooseUs";
import Testimonials from "@/components/HomePage/Testimonials/Testimonials";
import FaqSection from "@/components/HomePage/FaqSection/FaqSection";
import FinalCta from "@/components/HomePage/FinalCta/FinalCta";
import { getMarket } from "@/lib/market";
import { getBrand, officeCity, officeStreet } from "@/lib/brand";
import { getDesign } from "@/lib/design";
import { servicesFor } from "@/lib/services";
import { getCompanySettings } from "../../../actions/admin/companySettings";
import RoseContact from "@/designs/rose/RoseContactPage/RoseContact";
import RoseFaq from "@/designs/rose/RoseFaq/RoseFaq";
import RoseFinalCta from "@/designs/rose/RoseFinalCta/RoseFinalCta";

export async function generateMetadata(): Promise<Metadata> {
  const [brand, market] = await Promise.all([getBrand(), getMarket()]);
  return {
    title: "Contact",
    description: `Contact ${brand.name} in ${market.city}: call dispatch, or send a message about bookings, corporate accounts and group trips.`,
    alternates: { canonical: "/contact" },
  };
}

export default async function Page() {
  const [market, design] = await Promise.all([getMarket(), getDesign()]);

  if (design === "rose") {
    const [brand, settings] = await Promise.all([
      getBrand(),
      getCompanySettings().catch(() => null),
    ]);
    const street = officeStreet(settings?.officeAddress);
    return (
      <main>
        <RoseContact
          address={[
            ...(street ? [street] : []),
            officeCity(settings?.officeCity, market),
          ]}
          phone={brand.phone}
          email={brand.email}
          services={servicesFor(market).map((s) => s.title)}
        />
        <RoseFaq />
        <RoseFinalCta />
      </main>
    );
  }

  return (
    <main>
      {/* White page, so the nav uses dark text */}
      <Nav variant='dark' />
      <ContactSection />
      <ContactMarquee market={market} />
      <WhyChooseUs />
      <Testimonials />
      <FaqSection />
      <FinalCta />
    </main>
  );
}
