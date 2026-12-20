import type { Metadata } from "next";
import AboutUsHero from "@/components/AboutPage/AboutUsHero/AboutUsHero";
import OurStory from "@/components/AboutPage/OurStory/OurStory";
import OurStandards from "@/components/AboutPage/OurStandards/OurStandards";
import AreasWeServe from "@/components/AboutPage/AreasWeServe/AreasWeServe";
import Chauffeurs from "@/components/AboutPage/Chauffeurs/Chauffeurs";
import PreRideCheck from "@/components/AboutPage/PreRideCheck/PreRideCheck";
import WhoWeDrive from "@/components/AboutPage/WhoWeDrive/WhoWeDrive";
import FinalCta from "@/components/HomePage/FinalCta/FinalCta";
import HeroStage from "@/components/HomePage/HeroStage/HeroStage";
import { getMarket, getPhotos } from "@/lib/market";
import { getBrand, officeCity } from "@/lib/brand";
import { getCompanySettings } from "../../../actions/admin/companySettings";
import {
  AIRPORT_FREE_WAIT_MINUTES,
  BOOKING_LEAD_HOURS,
} from "@/lib/booking/rules";
import { getDesign } from "@/lib/design";
import RoseAboutHero from "@/designs/rose/RoseAboutPage/RoseAboutHero";
import RoseAboutStory from "@/designs/rose/RoseAboutPage/RoseAboutStory";
import RoseAboutGallery from "@/designs/rose/RoseAboutPage/RoseAboutGallery";
import RoseAboutDrivers from "@/designs/rose/RoseAboutPage/RoseAboutDrivers";
import RoseAboutStandards from "@/designs/rose/RoseAboutPage/RoseAboutStandards";
import RoseAboutPreRide from "@/designs/rose/RoseAboutPage/RoseAboutPreRide";
import RoseAboutHistory from "@/designs/rose/RoseAboutPage/RoseAboutHistory";
import RoseAboutTimeline from "@/designs/rose/RoseAboutPage/RoseAboutTimeline";
import RoseAboutBeliefs from "@/designs/rose/RoseAboutPage/RoseAboutBeliefs";
import {
  historySteps,
  milestones,
  promises,
} from "@/designs/rose/RoseAboutPage/aboutContent";
import RoseTestimonials from "@/designs/rose/RoseTestimonials/RoseTestimonials";
import RoseFaq from "@/designs/rose/RoseFaq/RoseFaq";
import RoseFinalCta from "@/designs/rose/RoseFinalCta/RoseFinalCta";
import { fleetFor } from "@/lib/fleetDetails";
import roseStyles from "@/designs/rose/RoseAboutPage/RoseAboutPage.module.css";
import styles from "./page.module.css";

// The operator's name and the market's city, so a demo's tab reads as the
// prospect's own About page.
export async function generateMetadata(): Promise<Metadata> {
  const [brand, market] = await Promise.all([getBrand(), getMarket()]);
  const title = `About ${brand.name} | Black Car Service in ${market.city}`;
  const description = `${brand.name} is a locally owned chauffeured car service in ${market.city}. We drive ${market.copy.aboutDrive}.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: "/about" },
    openGraph: { title, description, url: "/about" },
  };
}

export default async function Page() {
  const [market, brand, photos, settings, design] = await Promise.all([
    getMarket(),
    getBrand(),
    getPhotos(),
    getCompanySettings().catch(() => null),
    getDesign(),
  ]);
  const basedIn = officeCity(settings?.officeCity, market);

  if (design === "rose") {
    const fleet = fleetFor(market);
    return (
      <main>
        <RoseAboutHero market={market} brandName={brand.name} />
        {/* Everything below scrolls up over the hero */}
        <div className={roseStyles.over}>
          <RoseAboutStory
            parts={[
              {
                text: `${brand.name} is a locally owned chauffeured car service in ${market.city}.`,
              },
              {
                photo: {
                  src: "/images/other/aboutHeroii.jpg",
                  alt: "A chauffeur driving a passenger",
                },
              },
              { text: `We drive ${market.copy.aboutDrive},` },
              {
                photo: {
                  src: "/img9.jpg",
                  alt: "A chauffeur's hand on the steering wheel",
                },
              },
              {
                text: `with chauffeurs who know ${market.copy.chauffeursKnow}, and the price shown before you book.`,
              },
            ]}
            // Numbers the site itself can stand behind, the same as the
            // Classic About page: no made-up history.
            numbers={[
              {
                value: String(AIRPORT_FREE_WAIT_MINUTES),
                unit: "min",
                label: "Free wait after your flight lands",
              },
              {
                value: String(market.airports.length),
                label: `${market.city} airports we drive to`,
              },
              {
                value: `${market.areas.length}+`,
                label: `Areas across ${market.region}`,
              },
              {
                value: String(BOOKING_LEAD_HOURS),
                unit: "hr",
                label: "Book this far ahead, any time of day",
              },
            ]}
          />
          <RoseAboutGallery />
          <RoseAboutDrivers brandName={brand.name} />
          <RoseAboutStandards brandName={brand.name} />
          <RoseAboutPreRide market={market} />
          <RoseAboutHistory steps={historySteps(market, brand.name, fleet)} />
          <RoseAboutTimeline items={milestones(market, brand.name, fleet)} />
          <RoseAboutBeliefs
            promises={promises(market)}
            photo={market.images.city}
          />
          <RoseTestimonials market={market} />
          <RoseFaq />
          <RoseFinalCta />
        </div>
      </main>
    );
  }

  return (
    <main className={styles.main}>
      {/* The hero stays pinned to the screen... */}
      <HeroStage className={styles.heroStage}>
        <AboutUsHero market={market} brandName={brand.name} basedIn={basedIn} />
      </HeroStage>

      {/* ...and the next sections scroll up over it. */}
      <div className={styles.overHero}>
        <OurStory
          market={market}
          brandName={brand.name}
          basedIn={basedIn}
          photo={photos.story}
        />
        <AreasWeServe market={market} />
        <OurStandards phoneTel={brand.phone.tel} />
        <WhoWeDrive />
        <PreRideCheck market={market} />
        <Chauffeurs brandName={brand.name} />
        <FinalCta />
      </div>
    </main>
  );
}
