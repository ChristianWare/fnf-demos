// The state airport directories, by state code. Add a state: copy
// arizona.ts, fill it in from the FAA's NPIAS list, and add it here. Every
// market in that state then shows it on the Rosé /airports page.

import type { Market } from "@/markets";
import { andList } from "@/markets";
import type {
  StateAirport,
  StateAirportDirectory,
  StateAirportGroup,
} from "./types";
import { ARIZONA } from "./arizona";
import { NEVADA } from "./nevada";

export type {
  StateAirport,
  StateAirportDirectory,
  StateAirportGroup,
} from "./types";

const DIRECTORIES: Record<string, StateAirportDirectory> = {
  [ARIZONA.stateCode]: ARIZONA,
  [NEVADA.stateCode]: NEVADA,
};

/** The market's state directory, or null until its state has one. */
export function stateAirportsFor(market: Market): StateAirportDirectory | null {
  return DIRECTORIES[market.stateCode] ?? null;
}

export function countGroup(
  dir: StateAirportDirectory,
  group: StateAirportGroup,
): number {
  return dir.airports.filter((a) => a.group === group).length;
}

/** Does the market drive this airport every day (one of its cards)? */
export function isMarketAirport(market: Market, a: StateAirport): boolean {
  return market.airports.some((m) => m.code === a.iata || m.code === a.faa);
}

/** State questions for the FAQ, worked out from the directory so they only
 *  say what the tables say. */
export function stateAirportFaqs(
  market: Market,
  dir: StateAirportDirectory,
): { topic: string; question: string; answer: string }[] {
  const total = dir.airports.length;
  const commercial = dir.airports
    .filter((a) => a.group === "commercial")
    .sort((a, b) => (b.enplanements ?? 0) - (a.enplanements ?? 0));
  const boardings = commercial.reduce((n, a) => n + (a.enplanements ?? 0), 0);
  const [top] = commercial;
  const topLine =
    top?.enplanements && top.enplanements > boardings / 2
      ? ` ${top.name} carries most of the state's airline passengers, with ${top.enplanements.toLocaleString("en-US")} boardings in ${dir.year}.`
      : "";

  return [
    {
      topic: market.state,
      question: `How many airports are in ${market.state}?`,
      answer: `${market.state} has ${total} public-use airports in the FAA's national airport system: ${countGroup(dir, "commercial")} commercial service airports, ${countGroup(dir, "reliever")} reliever airports for private aviation and ${countGroup(dir, "regional")} general aviation airports.`,
    },
    ...(commercial.length
      ? [
          {
            topic: market.state,
            question: `Which ${market.state} airports have commercial flights?`,
            answer: `${andList(commercial.map((a) => `${a.name} (${a.iata ?? a.faa})`))}.${topLine}`,
          },
        ]
      : []),
  ];
}
