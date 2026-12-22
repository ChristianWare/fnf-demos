// Every market a demo can be set in. Add a city: copy a market file, fill
// it in (its hero video is a Cloudinary upload), add it here, and put its
// city photo in /public/markets/<id>/. Then add it to the Previews form in
// the Fonts & Footers admin (src/lib/demos/options.ts).

import type { Market, Photo } from "./types";
import { LAS_VEGAS } from "./las-vegas";
import { PHOENIX } from "./phoenix";
import { LOS_ANGELES } from "./los-angeles";
import { ATLANTA } from "./atlanta";
import { NEW_YORK } from "./new-york";
import { CHICAGO } from "./chicago";
import { MIAMI } from "./miami";
import { HOUSTON } from "./houston";
import { DETROIT } from "./detroit";

export type {
  Market,
  MarketAirport,
  MarketArea,
  MarketPlace,
  Photo,
} from "./types";

export const MARKETS: Record<string, Market> = {
  [PHOENIX.id]: PHOENIX,
  [ATLANTA.id]: ATLANTA,
  [LAS_VEGAS.id]: LAS_VEGAS,
  [LOS_ANGELES.id]: LOS_ANGELES,
  [NEW_YORK.id]: NEW_YORK,
  [CHICAGO.id]: CHICAGO,
  [MIAMI.id]: MIAMI,
  [HOUSTON.id]: HOUSTON,
  [DETROIT.id]: DETROIT,
};

export const DEFAULT_MARKET_ID = PHOENIX.id;

/** The market with this id, or Phoenix for anything unknown. */
export function marketById(id: string | null | undefined): Market {
  return (id && MARKETS[id.trim()]) || MARKETS[DEFAULT_MARKET_ID];
}

/** The photo in the home page's about intro, for every market. A demo
 *  can swap in the prospect's own (getPhotos()). */
export const HOME_PHOTO = {
  src: "/img5.jpg",
  alt: "Chauffeur waiting beside the car",
};

/** The photo beside the numbers on the About page, for every market. A
 *  demo can swap in the prospect's own (getPhotos()). */
export const STORY_PHOTO = {
  src: "/images/img12.jpg",
  alt: "Man in a suit stepping into a car",
};

/** Real airport photos (curbside, terminal, apron) for airports without
 *  a photo of their own. None shows a named airport, so any market can
 *  use them, and four in a row are all different. */
const AIRPORT_STAND_INS: Photo[] = [
  {
    src: "/images/airports/terminal-curb.jpg",
    alt: "Cars lined up at an airport terminal's curb",
  },
  {
    src: "/images/airports/jet-door.jpg",
    alt: "A traveler stepping into a black car beside a jet",
  },
  {
    src: "/images/airports/terminal-luggage.jpg",
    alt: "Travelers with a suitcase and passport in a terminal",
  },
  {
    src: "/images/airports/jet-stairs.jpg",
    alt: "A passenger in a black car beside a jet's stairs",
  },
];

/** The airport's own photo, or a stand-in picked by where the photo sits
 *  on the page (`slot`, else its place in the list), so neighbours differ. */
export function airportPhoto(
  market: Market,
  index: number,
  slot = index,
): Photo {
  return (
    market.airports[index]?.photo ??
    AIRPORT_STAND_INS[slot % AIRPORT_STAND_INS.length]
  );
}

/** Where an airport's "Book a pickup" goes. Air-tour fields aren't in the
 *  booking tool's airport list, so those open the plain booking tool. */
export function airportBookHref(a: Market["airports"][number]): string {
  return a.kind === "tours"
    ? "/book"
    : `/book?trip=from-airport&airport=${encodeURIComponent(a.code)}`;
}

/** "A", "A and B", "A, B and C". */
export function andList(items: string[]): string {
  if (items.length < 2) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** The main airport plus the private-aviation ones: where we meet jets. */
export function fboAirports(market: Market) {
  const [main, ...rest] = market.airports;
  return [main, ...rest.filter((a) => a.kind === "private")];
}

/** Questions for the /airports page, built from the market's airports so
 *  they only say what the cards say. */
export function airportFaqs(
  market: Market,
  rules: { freeWaitMinutes: number },
): { topic: string; question: string; answer: string }[] {
  const [main] = market.airports;
  const all = andList(market.airports.map((a) => `${a.shortName} (${a.code})`));
  const privates = market.airports.filter((a) => a.kind === "private");
  return [
    {
      topic: market.city,
      question: `Which airports do you drive to in ${market.city}?`,
      answer: `${all}, every day. Long-distance rides to other airports are available by quote: call us with the route and the date.`,
    },
    {
      topic: "Pickups",
      question: `Where do I meet my chauffeur at ${main.shortName}?`,
      answer:
        "Inside baggage claim, holding a sign with your name. They'll help with your bags and walk you to the car.",
    },
    {
      topic: "Pickups",
      question: "What if my flight is delayed?",
      answer: `We track your flight and move your pickup time with it. You get ${rules.freeWaitMinutes} minutes of free wait after landing, so a slow bag carousel never costs you.`,
    },
    ...(privates.length
      ? [
          {
            topic: "Private aviation",
            question: `Can I fly private into ${market.city}?`,
            answer: `Yes. Private jets use the FBOs at ${andList(fboAirports(market).map((a) => a.shortName))}. Give us your tail number when you book and we'll meet the aircraft at the FBO.`,
          },
        ]
      : []),
  ];
}
