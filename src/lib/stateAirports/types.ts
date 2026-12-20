// Every public airport in a market's state, for the Rosé /airports page's
// directory. One file per state in this folder, listed in ./index.ts. A
// market whose state has no file yet shows the page without the
// directory.

export type StateAirportGroup = "commercial" | "reliever" | "regional";

export type StateAirport = {
  name: string;
  city: string;
  faa: string;
  iata?: string;
  icao?: string;
  group: StateAirportGroup;
  /** The FAA category, in words. */
  role: string;
  /** Passenger boardings in the directory's year, where the FAA records
   *  any. */
  enplanements?: number;
  /** Rough drive from the market's center ("From the Strip"). Optional:
   *  the column only shows when a state's file has them. */
  drive?: string;
  /** One line: what it is, or what we do there. */
  note?: string;
};

export type StateAirportDirectory = {
  stateCode: string;
  /** The year of the boardings figures. */
  year: number;
  /** A heading and a line of copy for each group, in this order. */
  groups: { key: StateAirportGroup; heading: string; blurb: string }[];
  airports: StateAirport[];
  /** The line under the tables: where the figures come from. */
  source: string;
};
