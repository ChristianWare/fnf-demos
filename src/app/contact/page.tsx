import type { Metadata } from "next";
import Nav from "@/components/shared/Nav/Nav";
import ContactSection from "@/components/ContactPage/ContactSection/ContactSection";
import ContactMarquee from "@/components/ContactPage/ContactMarquee/ContactMarquee";
import WhyChooseUs from "@/components/HomePage/WhyChooseUs/WhyChooseUs";
import Testimonials from "@/components/HomePage/Testimonials/Testimonials";
import FaqSection from "@/components/HomePage/FaqSection/FaqSection";
import FinalCta from "@/components/HomePage/FinalCta/FinalCta";
import { getMarket } from "@/lib/market";
import { getBrand } from "@/lib/brand";

export async function generateMetadata(): Promise<Metadata> {
  const [brand, market] = await Promise.all([getBrand(), getMarket()]);
  return {
    title: "Contact",
    description: `Contact ${brand.name} in ${market.city}: call dispatch, or send a message about bookings, corporate accounts and group trips.`,
    alternates: { canonical: "/contact" },
  };
}

export default async function Page() {
  const market = await getMarket();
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
