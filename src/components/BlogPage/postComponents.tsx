// The components a post can use in its MDX, with live prices:
//
//   <AirportFares />              airport transfer "from" price per vehicle
//   <CharterRates vehicles="executive-sprinter,motor-coach-bus" />
//                                  hourly rate, minimum and minimum total
//   <TripTotal vehicle="motor-coach-bus" hours="5" people="50" />
//                                  "At our current rates, that's about
//                                  $1,250, or about $25 a person."
//   <RideBox title="…" copy="…" /> the call to book
//
// Props are strings: MDX here doesn't run {expressions}, so hours={5}
// would arrive empty.
//
// Prices come from Admin → Vehicle Categories and Services (publicRates.ts),
// the same rates the booking tool quotes. A vehicle with no rate linked to
// its fleet page is left out, and with none at all the post points to the
// booking tool instead of showing a price.

import Link from "next/link";
import type { MDXComponents } from "mdx/types";
import type { FleetRates } from "@/lib/booking/publicRates";
import type { FleetVehicle } from "@/lib/fleetDetails";
import { usdShort } from "@/lib/booking/rules";
import type { Brand } from "@/lib/brand";
import styles from "./BlogPost.module.css";

export type PostPriceData = {
  rates: Map<string, FleetRates>;
  fleet: FleetVehicle[];
};

/** An hourly booking's total for `hours`: the minimum total (with fees),
 *  plus the hourly rate for each hour past the minimum. */
export function hourlyTotalCents(r: FleetRates, hours: number) {
  if (!r.hourlyRateCents || !r.hourlyMinimumCents) return null;
  const extra = Math.max(0, hours - r.hourlyMinHours);
  return r.hourlyMinimumCents + extra * r.hourlyRateCents;
}

function NoPrices() {
  return (
    <p className={styles.ptP}>
      Your exact price shows in our{" "}
      <Link href='/book' className={styles.ptLink}>
        booking tool
      </Link>{" "}
      before you book.
    </p>
  );
}

export function postComponents(
  data: PostPriceData,
  brand: Brand,
): MDXComponents {
  const priced = (slugs?: string) => {
    const want = slugs
      ?.split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    return data.fleet
      .filter((v) => !want || want.includes(v.slug))
      .map((v) => ({ v, r: data.rates.get(v.slug) }))
      .filter(
        (x): x is { v: FleetVehicle; r: FleetRates } =>
          !!x.r && !x.r.callForPricing,
      );
  };

  function AirportFares() {
    const rows = priced().filter((x) => x.r.airportFromCents);
    if (!rows.length) return <NoPrices />;
    return (
      <div className={styles.ptTableWrap}>
        <table className={styles.ptTable}>
          <thead className={styles.ptThead}>
            <tr>
              <th className={styles.ptTh}>Vehicle</th>
              <th className={styles.ptTh}>Passengers</th>
              <th className={styles.ptTh}>Airport transfer from</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ v, r }) => (
              <tr key={v.slug}>
                <td className={styles.ptTd}>
                  <Link href={`/fleet/${v.slug}`} className={styles.ptLink}>
                    {v.name}
                  </Link>
                </td>
                <td className={styles.ptTd}>Up to {v.passengers}</td>
                <td className={styles.ptTd}>
                  <strong className={styles.ptStrong}>
                    {usdShort(r.airportFromCents!)}
                  </strong>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  function CharterRates({ vehicles }: { vehicles?: string }) {
    const rows = priced(vehicles).filter((x) => x.r.hourlyRateCents);
    if (!rows.length) return <NoPrices />;
    return (
      <div className={styles.ptTableWrap}>
        <table className={styles.ptTable}>
          <thead className={styles.ptThead}>
            <tr>
              <th className={styles.ptTh}>Vehicle</th>
              <th className={styles.ptTh}>Passengers</th>
              <th className={styles.ptTh}>Per hour</th>
              <th className={styles.ptTh}>Minimum</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ v, r }) => (
              <tr key={v.slug}>
                <td className={styles.ptTd}>
                  <Link href={`/fleet/${v.slug}`} className={styles.ptLink}>
                    {v.name}
                  </Link>
                </td>
                <td className={styles.ptTd}>Up to {v.passengers}</td>
                <td className={styles.ptTd}>
                  <strong className={styles.ptStrong}>
                    {usdShort(r.hourlyRateCents!)}
                  </strong>
                </td>
                <td className={styles.ptTd}>
                  {r.hourlyMinHours} hours
                  {r.hourlyMinimumCents
                    ? ` (${usdShort(r.hourlyMinimumCents)} total)`
                    : ""}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  function TripTotal({
    vehicle,
    hours,
    people,
  }: {
    vehicle: string;
    hours: string;
    people?: string;
  }) {
    const h = Number(hours);
    const n = Number(people);
    const r = data.rates.get(vehicle);
    const total =
      r && !r.callForPricing && h > 0 ? hourlyTotalCents(r, h) : null;
    if (!total) return <>Your total shows in the booking tool.</>;
    // Whole dollars per person, rounded up
    const each = n > 0 ? Math.ceil(total / 100 / n) * 100 : null;
    return (
      <>
        At our current rates, that&apos;s{" "}
        <strong className={styles.ptStrong}>
          about {usdShort(Math.round(total / 100) * 100)}
        </strong>
        {each ? `, or about ${usdShort(each)} a person` : ""}.
      </>
    );
  }

  function RideBox({
    title = "Need a ride? See your price",
    copy,
  }: {
    title?: string;
    copy?: string;
  }) {
    return (
      <aside className={styles.rideBox} aria-label={title}>
        <p className={styles.rideTitle}>{title}</p>
        <p className={styles.rideCopy}>
          {copy ? `${copy} ` : ""}
          {brand.name} shows your total before you book: no surge pricing, ever.
        </p>
        <div className={styles.rideActions}>
          <Link href='/book' className={styles.rideBook}>
            See your price
            <svg viewBox='0 0 24 24' aria-hidden='true'>
              <path d='M5 12h13M13 6l6 6-6 6' />
            </svg>
          </Link>
          <a href={`tel:${brand.phone.tel}`} className={styles.rideCall}>
            Call {brand.phone.display}
          </a>
        </div>
      </aside>
    );
  }

  return { AirportFares, CharterRates, TripTotal, RideBox };
}
