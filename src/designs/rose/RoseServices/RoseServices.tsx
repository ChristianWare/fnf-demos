import LayoutWrapper from "@/components/shared/LayoutWrapper";
import { serviceDetailsFor } from "@/lib/serviceDetails";
import { servicesData } from "@/lib/services";
import type { Market } from "@/markets";
import RosePill from "../RosePill/RosePill";
import RoseServicesCarousel, {
  type ServiceSlide,
} from "./RoseServicesCarousel";
import styles from "./RoseServices.module.css";

/**
 * The Rosé home page's services: the "Services" pill, a heading, then every
 * service as a tall photo card in a 3D carousel. Each card's photo is the
 * one on that service's page, and its line is the first two of the page's
 * "What's included" chips.
 */
export default function RoseServices({ market }: { market: Market }) {
  const details = serviceDetailsFor(market);
  const slides: ServiceSlide[] = servicesData.flatMap((s) => {
    const d = details.find((x) => x.slug === s.slug);
    if (!d) return [];
    return [
      {
        slug: s.slug,
        title: s.title,
        line: d.tags.slice(0, 2).join(" · "),
        image: d.heroImage,
        alt: d.heroAlt,
        position: d.heroPosition,
      },
    ];
  });

  return (
    <section className={styles.section} aria-labelledby='rose-services-heading'>
      <LayoutWrapper>
        <div className={styles.top}>
          <RosePill text='Services' />
          <h2 id='rose-services-heading' className={styles.heading}>
            Rides for Every Occasion in {market.city}
          </h2>
        </div>
        <RoseServicesCarousel slides={slides} />
      </LayoutWrapper>
    </section>
  );
}
