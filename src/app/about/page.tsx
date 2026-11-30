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
  const [market, brand, photos, settings] = await Promise.all([
    getMarket(),
    getBrand(),
    getPhotos(),
    getCompanySettings().catch(() => null),
  ]);
  const basedIn = officeCity(settings?.officeCity, market);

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
