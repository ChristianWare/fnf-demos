import Image from "next/image";
import Link from "next/link";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import type { FleetVehicle } from "@/lib/fleetDetails";
import type { FleetRates } from "@/lib/booking/publicRates";
import {
  fleetFrom,
  fleetPolicyLines,
  fleetPrice,
  fleetRateLines,
} from "@/lib/fleetPricing";
import RoseNav from "../RoseNav/RoseNav";
import RosePill from "../RosePill/RosePill";
import styles from "./RoseFleetDetail.module.css";

function Check() {
  return (
    <svg className={styles.check} viewBox='0 0 16 16' aria-hidden='true'>
      <path d='M3 8.5l3.2 3L13 4.5' />
    </svg>
  );
}

function Arrow() {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true'>
      <path d='M5 12h14M13 6l6 6-6 6' />
    </svg>
  );
}

function Stars() {
  return (
    <span className={styles.stars} role='img' aria-label='5 out of 5 stars'>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox='0 0 24 24' aria-hidden='true'>
          <path d='M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z' />
        </svg>
      ))}
    </span>
  );
}

/**
 * The Rosé /fleet/[slug] page: the Classic page's content (vehicle and
 * capacity track, name, stats, best for, the detail rows beside a sticky
 * booking card, then the rest of the fleet) in Rosé dress.
 */
export default function RoseFleetDetail({
  vehicle: v,
  fleet,
  rates,
  allRates,
  phone,
}: {
  vehicle: FleetVehicle;
  /** Every vehicle (fleetFor(market)), for the track and the rest. */
  fleet: FleetVehicle[];
  /** Null until a vehicle category is linked to this page in the admin. */
  rates: FleetRates | null;
  /** Every vehicle's rates by slug, for "from" on the other cards. */
  allRates: Map<string, FleetRates>;
  phone: { display: string; tel: string };
}) {
  const STOPS = [...fleet].sort((a, b) => a.passengers - b.passengers);
  const price = fleetPrice(rates, v.passengers);
  const others = fleet.filter((o) => o.slug !== v.slug);
  const rateLines = fleetRateLines(rates);
  const policyLines = fleetPolicyLines(v.policyNotes);

  return (
    <>
      {/* ── Intro: a wine panel like the home hero card ── */}
      <section className={styles.hero} aria-labelledby='vehicle-heading'>
        <div className={styles.panel}>
          <RoseNav />
          <div className={styles.panelInner}>
            <nav className={styles.crumbs} aria-label='Breadcrumb'>
              <Link href='/fleet'>Fleet</Link>
              <span aria-hidden='true'>/</span>
              <span aria-current='page'>{v.name}</span>
            </nav>

            <div className={styles.introGrid}>
              <div className={styles.stage}>
                <Image
                  src={v.image.src}
                  alt={v.image.alt}
                  fill
                  priority
                  sizes='(max-width: 1068px) 100vw, 55vw'
                  className={styles.cutout}
                />
                <div className={styles.track} aria-hidden='true'>
                  <span className={styles.line} />
                  {STOPS.map((o) => (
                    <span
                      key={o.slug}
                      className={`${styles.stop} ${o.slug === v.slug ? styles.stopActive : ""}`}
                    >
                      <span className={styles.stopTag}>
                        {o.passengers}
                        <span className={styles.stopName}> · {o.short}</span>
                      </span>
                      <span className={styles.stopDot} />
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.side}>
                <div className={styles.chips}>
                  <span className={styles.chipPink}>{v.passengers} seats</span>
                  <span className={styles.chipLine}>{v.vehicleClass}</span>
                </div>

                <h1 id='vehicle-heading' className={styles.heading}>
                  {v.name}
                </h1>
                <p className={styles.intro}>{v.intro}</p>

                <dl className={styles.stats}>
                  <div className={styles.stat}>
                    <dt className={styles.statLabel}>Passengers</dt>
                    <dd className={styles.statValue}>Up to {v.passengers}</dd>
                  </div>
                  <div className={styles.stat}>
                    <dt className={styles.statLabel}>Bags</dt>
                    <dd className={styles.statValue}>{v.luggage}</dd>
                  </div>
                  <div className={styles.stat}>
                    <dt className={styles.statLabel}>{v.extra.label}</dt>
                    <dd className={styles.statValue}>{v.extra.value}</dd>
                  </div>
                </dl>

                {v.bestFor.length > 0 && (
                  <div className={styles.best}>
                    <span className={styles.bestLabel}>Best for</span>
                    <ul className={styles.bestList}>
                      {v.bestFor.map((b) => (
                        <li key={b} className={styles.bestItem}>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className={styles.actions}>
                  <Link href='/book' className={styles.bookButton}>
                    {v.cta}
                    <span className={styles.bookArrow}>
                      <Arrow />
                    </span>
                  </Link>
                  <a href={`tel:${phone.tel}`} className={styles.callButton}>
                    Call {phone.display}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Details: rows left, sticky card right ── */}
      <section className={styles.details} aria-label={`${v.name} details`}>
        <LayoutWrapper>
          <div className={styles.layout}>
            <div className={styles.content}>
              <div className={styles.row}>
                <h2 className={styles.tag}>Vehicle details</h2>
                <div className={styles.rowBody}>
                  <p className={styles.text}>{v.about}</p>
                </div>
              </div>

              <div className={styles.row}>
                <h2 className={styles.tag}>Features</h2>
                <ul className={`${styles.rowBody} ${styles.checks}`}>
                  {v.features.map((f) => (
                    <li key={f} className={styles.checkItem}>
                      <Check />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.row}>
                <h2 className={styles.tag}>Specs</h2>
                <dl className={`${styles.rowBody} ${styles.specs}`}>
                  {v.specs.map((s) => (
                    <div key={s.label} className={styles.spec}>
                      <dt className={styles.specLabel}>{s.label}</dt>
                      <dd className={styles.specValue}>{s.value}</dd>
                    </div>
                  ))}
                  <div className={styles.spec}>
                    <dt className={styles.specLabel}>Capacity</dt>
                    <dd className={styles.specValue}>
                      {v.passengers} passengers, {v.luggage} bags
                    </dd>
                  </div>
                </dl>
              </div>

              <div className={styles.row}>
                <h2 className={styles.tag}>Rates & booking</h2>
                <ul className={`${styles.rowBody} ${styles.checks}`}>
                  {rateLines.map((l) => (
                    <li key={l} className={styles.checkItem}>
                      <Check />
                      {l}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.row}>
                <h2 className={styles.tag}>Policies</h2>
                <ul className={`${styles.rowBody} ${styles.checks}`}>
                  {policyLines.map((l) => (
                    <li key={l} className={styles.checkItem}>
                      <Check />
                      {l}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.row}>
                <h2 className={styles.tag}>Feedback</h2>
                <figure className={`${styles.rowBody} ${styles.review}`}>
                  <blockquote className={styles.quote}>
                    <p>
                      [Review placeholder — shows one of the operator&apos;s
                      real Google reviews]
                    </p>
                  </blockquote>
                  <figcaption className={styles.reviewer}>
                    <span className={styles.reviewerText}>
                      <span className={styles.reviewerName}>Rider name</span>
                      <span className={styles.reviewerRole}>{v.name}</span>
                    </span>
                    <Stars />
                  </figcaption>
                </figure>
              </div>

              <div className={styles.gallery}>
                {v.gallery.slice(0, 2).map((g) => (
                  <div key={g.src} className={styles.photo}>
                    <Image
                      src={g.src}
                      alt={g.alt}
                      fill
                      sizes='(max-width: 1068px) 50vw, 30vw'
                      className={styles.image}
                    />
                  </div>
                ))}
              </div>
            </div>

            <aside className={styles.aside} aria-label='Book this vehicle'>
              <div className={styles.summary}>
                <div className={styles.summaryPhoto}>
                  <Image
                    src={v.image.src}
                    alt=''
                    fill
                    sizes='(max-width: 1068px) 100vw, 400px'
                    className={styles.summaryCutout}
                  />
                </div>

                <div className={styles.summaryStat}>
                  <span className={styles.summaryEyebrow}>{price.eyebrow}</span>
                  <p
                    className={`${styles.summaryValue} ${price.value.length > 5 ? styles.summaryValueLong : ""}`}
                  >
                    {price.value}
                    {price.unit && (
                      <span className={styles.summaryUnit}>{price.unit}</span>
                    )}
                  </p>
                  <span className={styles.summaryLabel}>{price.label}</span>
                </div>

                <ul className={styles.summaryChips}>
                  {v.features.slice(0, 4).map((f) => (
                    <li key={f} className={styles.summaryChip}>
                      {f}
                    </li>
                  ))}
                </ul>

                <div className={styles.summaryFoot}>
                  <Link href='/book' className={styles.bookButton}>
                    {v.cta}
                    <span className={styles.bookArrow}>
                      <Arrow />
                    </span>
                  </Link>
                  <p className={styles.summaryCall}>
                    Or call dispatch at{" "}
                    <a href={`tel:${phone.tel}`}>{phone.display}</a>
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </LayoutWrapper>
      </section>

      {/* ── The rest of the fleet ── */}
      <section className={styles.others} aria-labelledby='others-heading'>
        <LayoutWrapper>
          <div className={styles.othersTop}>
            <RosePill text='Fleet' />
            <h2 id='others-heading' className={styles.othersTitle}>
              The rest of the fleet
            </h2>
          </div>
          <ul className={styles.otherList}>
            {others.map((o) => {
              const from = fleetFrom(allRates.get(o.slug));
              return (
                <li key={o.slug} className={styles.other}>
                  <div className={styles.otherImg}>
                    <Image
                      src={o.image.src}
                      alt=''
                      fill
                      sizes='(max-width: 568px) 100vw, (max-width: 1068px) 50vw, 33vw'
                      className={styles.otherCutout}
                    />
                  </div>
                  <div className={styles.otherBody}>
                    <Link
                      href={`/fleet/${o.slug}`}
                      className={styles.otherName}
                    >
                      {o.name}
                    </Link>
                    <span className={styles.otherMeta}>
                      <span>{o.passengers} passengers</span>
                      <span>{o.luggage} bags</span>
                      {from && <span className={styles.otherFrom}>{from}</span>}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </LayoutWrapper>
      </section>
    </>
  );
}
