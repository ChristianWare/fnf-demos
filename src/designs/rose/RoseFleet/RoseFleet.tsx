import LayoutWrapper from "@/components/shared/LayoutWrapper";
import { getFleetRatesBySlug } from "@/lib/booking/publicRates";
import { fleetFor } from "@/lib/fleetDetails";
import { fleetFrom } from "@/lib/fleetPricing";
import type { Market } from "@/markets";
import RosePill from "../RosePill/RosePill";
import RoseFleetSlider, {
  type FleetGroup,
  type FleetSlide,
} from "./RoseFleetSlider";
import styles from "./RoseFleet.module.css";

/** Which filter each vehicle sits under (by its fleet slug). */
const GROUP_OF: Record<string, Exclude<FleetGroup, "all">> = {
  "executive-sedan": "cars",
  "luxury-suv": "cars",
  "stretch-limousine": "limos",
  "executive-sprinter": "groups",
  "motor-coach-bus": "groups",
};

/**
 * The Rosé home page's fleet: the "Fleet" pill, a heading, filters, then
 * three arches. The middle one shows a vehicle (its cut-out photo from the
 * fleet pages) with its details; the two beside it show the ones before
 * and after it, blurred. Prices come from Admin → Vehicle Categories.
 */
export default async function RoseFleet({ market }: { market: Market }) {
  const rates = await getFleetRatesBySlug().catch(
    () => new Map<string, never>(),
  );
  const slides: FleetSlide[] = fleetFor(market).map((v) => ({
    slug: v.slug,
    name: v.name,
    // The first sentence, so the card stays below the car
    blurb: v.intro.split(/(?<=\.)\s/)[0],
    seats: v.passengers,
    bags: v.luggage,
    image: v.image.src,
    alt: v.image.alt,
    from: fleetFrom(rates.get(v.slug)),
    group: GROUP_OF[v.slug] ?? "cars",
  }));

  return (
    <section className={styles.section} aria-labelledby='rose-fleet-heading'>
      <LayoutWrapper>
        <div className={styles.top}>
          <RosePill text='Fleet' />
          <h2 id='rose-fleet-heading' className={styles.heading}>
            The Right Car for Every Ride
          </h2>
        </div>
      </LayoutWrapper>

      <RoseFleetSlider slides={slides} />

      <div className={styles.marquee} aria-hidden='true'>
        <div className={styles.marqueeTrack}>
          {/* Two sets: the track slides by one set, so it never ends */}
          {[0, 1].map((set) => (
            <div key={set} className={styles.marqueeSet}>
              {[0, 1, 2].map((n) => (
                <span key={n} className={styles.marqueeItem}>
                  <span className={styles.marqueeWord}>Ride in style</span>
                  <svg viewBox='0 0 24 24' className={styles.marqueeIcon}>
                    <circle cx='12' cy='12' r='9' />
                    <circle cx='12' cy='12' r='2.6' />
                    <path d='M3.4 10.4c2.8-1 5.6-1.5 8.6-1.5s5.8.5 8.6 1.5M10 14.4 7 20M14 14.4l3 5.6' />
                  </svg>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
