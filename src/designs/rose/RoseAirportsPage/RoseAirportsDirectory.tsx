import LayoutWrapper from "@/components/shared/LayoutWrapper";
import {
  isMarketAirport,
  type StateAirportDirectory,
} from "@/lib/stateAirports";
import type { Market } from "@/markets";
import RosePill from "../RosePill/RosePill";
import styles from "./RoseAirportsPage.module.css";

/**
 * The Rosé /airports directory: every public airport in the market's state
 * (src/lib/stateAirports/), in three tables: commercial, private aviation,
 * regional. Each row becomes a small card on phones. The airports the
 * market drives every day get a "We drive here" tag.
 */
export default function RoseAirportsDirectory({
  market,
  directory: dir,
}: {
  market: Market;
  directory: StateAirportDirectory;
}) {
  const hasDrive = dir.airports.some((a) => a.drive);
  const driveLabel = `From ${market.center}`;

  return (
    <section
      className={styles.directory}
      id='all-airports'
      aria-labelledby='directory-heading'
    >
      <LayoutWrapper>
        <div className={styles.sectionTop}>
          <div>
            <RosePill text='Every airport' />
            <h2 id='directory-heading' className={styles.sectionHeading}>
              All of {market.state}&apos;s airports.
            </h2>
          </div>
          <p className={styles.sectionIntro}>
            Codes, categories and {dir.year} passenger boardings
            {hasDrive
              ? `, with rough drive times from ${market.center},`
              : ""}{" "}
            for every public airport in the state&apos;s national airport
            system.
          </p>
        </div>

        {dir.groups.map((g) => {
          // Busiest first; airports without boardings keep the file's order
          const rows = dir.airports
            .filter((a) => a.group === g.key)
            .sort((a, b) => (b.enplanements ?? 0) - (a.enplanements ?? 0));
          if (!rows.length) return null;
          return (
            <div key={g.key} className={styles.group}>
              <div className={styles.groupHead}>
                <h3 className={styles.groupTitle}>
                  {g.heading}
                  <span className={styles.groupCount}>{rows.length}</span>
                </h3>
                <p className={styles.groupBlurb}>{g.blurb}</p>
              </div>

              <div className={styles.tableCard}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th scope='col'>Code</th>
                      <th scope='col'>Airport</th>
                      <th scope='col'>City</th>
                      <th scope='col'>Category</th>
                      <th scope='col' className={styles.num}>
                        {dir.year} boardings
                      </th>
                      {hasDrive && (
                        <th scope='col' className={styles.num}>
                          {driveLabel}
                        </th>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((a) => (
                      <tr key={a.faa}>
                        <td data-label='Code'>
                          <span className={styles.code}>{a.iata ?? a.faa}</span>
                        </td>
                        <td data-label='Airport' className={styles.airport}>
                          <span className={styles.airportName}>
                            {a.name}
                            {isMarketAirport(market, a) && (
                              <span className={styles.ours}>We drive here</span>
                            )}
                          </span>
                          {a.note && (
                            <span className={styles.note}>{a.note}</span>
                          )}
                          <span className={styles.codes}>
                            FAA {a.faa}
                            {a.iata && a.iata !== a.faa
                              ? ` · IATA ${a.iata}`
                              : ""}
                            {a.icao ? ` · ICAO ${a.icao}` : ""}
                          </span>
                        </td>
                        <td data-label='City'>{a.city}</td>
                        <td data-label='Category'>{a.role}</td>
                        <td
                          data-label={`${dir.year} boardings`}
                          className={styles.num}
                        >
                          <span className={styles.fig}>
                            {a.enplanements
                              ? a.enplanements.toLocaleString("en-US")
                              : "—"}
                          </span>
                        </td>
                        {hasDrive && (
                          <td data-label={driveLabel} className={styles.num}>
                            <span className={styles.fig}>{a.drive ?? "—"}</span>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })}

        <p className={styles.source}>
          {dir.source} A dash means the FAA recorded no boardings.
        </p>
      </LayoutWrapper>
    </section>
  );
}
