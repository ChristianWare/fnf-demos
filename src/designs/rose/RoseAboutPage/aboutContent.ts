// Words for the Rosé About page's story, timeline and beliefs, worked out
// from the market, the brand and the fleet. Nothing here is made-up
// history: where only the operator knows (the years on the timeline), the
// page shows a placeholder to fill in.

import { AIRPORT_FREE_WAIT_MINUTES } from "@/lib/booking/rules";
import type { FleetVehicle } from "@/lib/fleetDetails";
import { andList, type Market } from "@/markets";

export type HistoryStep = {
  id: string;
  label: string;
  /** Top right of the card. */
  when: string;
  paragraphs: string[];
  rows: { label: string; sub: string; value: string }[];
  note: string;
  photo: { src: string; alt: string };
  box: { title: string; items: string[] };
};

export function historySteps(
  market: Market,
  brandName: string,
  fleet: FleetVehicle[],
): HistoryStep[] {
  const bySize = [...fleet].sort((a, b) => a.passengers - b.passengers);
  const smallest = bySize[0];
  const largest = bySize[bySize.length - 1];
  return [
    {
      id: "idea",
      label: "The idea",
      when: "Where it started",
      paragraphs: [
        "What if a car service ran like a good airline crew? Early to every gate, a plan for every delay, and nobody left waiting at the curb at 4 a.m.",
        `That's the idea behind ${brandName}: a locally owned chauffeured car service in ${market.city}, with the price shown before you book and every flight tracked.`,
      ],
      rows: [
        {
          label: "Free wait",
          sub: "After every flight lands",
          value: `${AIRPORT_FREE_WAIT_MINUTES} min`,
        },
        {
          label: "Surprise charges",
          sub: "The price is shown before you book",
          value: "0",
        },
        { label: "Booking", sub: "Online, any hour", value: "24/7" },
      ],
      note: `${market.copy.licensed}.`,
      photo: {
        src: "/img9.jpg",
        alt: "A chauffeur's hand on the steering wheel",
      },
      box: {
        title: "The rules we run by",
        items: [
          "Show the price before the booking",
          "Track every flight",
          "Detail every car before every ride",
          "Follow the rider's lead",
          "Every ride counts the same",
        ],
      },
    },
    {
      id: "today",
      label: "Today",
      when: `Today, ${fleet.length} kinds of vehicle`,
      paragraphs: [
        `We drive ${market.copy.aboutDrive}, with chauffeurs who know ${market.copy.chauffeursKnow}.`,
        smallest && largest
          ? `The fleet runs from the ${smallest.name} to the ${largest.name}: one rider to the airport, or a group of ${largest.passengers} in one vehicle.`
          : "",
      ].filter(Boolean),
      rows: [
        {
          label: "Vehicle types",
          sub:
            smallest && largest
              ? `${smallest.short} to ${largest.short}`
              : "In the fleet",
          value: String(fleet.length),
        },
        {
          label: "Biggest group",
          sub: "In one vehicle",
          value: String(largest?.passengers ?? ""),
        },
        {
          label: "Airports",
          sub: `Across ${market.region}`,
          value: String(market.airports.length),
        },
      ],
      note: `Locally owned. ${market.copy.licensed}.`,
      photo: {
        src: "/images/Suburban/pexels-soner-ozcan-1462621-17004869.jpg",
        alt: "A black SUV waiting at a hotel entrance",
      },
      box: {
        title: "Where we drive",
        items: market.areas.slice(0, 5).map((a) => a.name),
      },
    },
    {
      id: "next",
      label: "Next",
      when: "What comes next",
      paragraphs: [
        "The plan is more of the same: more cars for the busiest weekends, more businesses on one monthly invoice, and more of the day trips riders ask for.",
        "Whatever the fleet looks like next, the rules stay where they are: the price before the booking, every flight tracked, and a chauffeur who's there before you are.",
      ],
      rows: [
        {
          label: "Areas",
          sub: `Across ${market.region}`,
          value: `${market.areas.length}+`,
        },
        { label: "Booking", sub: "Online, any hour", value: "24/7" },
        { label: "Rules we'll change", sub: "Ever", value: "0" },
      ],
      note: "Book online at any hour, or call dispatch.",
      photo: {
        src: "/images/Suburban/pexels-charlotteblackcarservice-36377058.jpg",
        alt: "A chauffeur waiting beside a black car",
      },
      box: {
        title: "What's next",
        items: [
          "More cars for the busiest weekends",
          "More corporate accounts, one invoice",
          "More day trips",
          "The same rules, every ride",
        ],
      },
    },
  ];
}

export type Milestone = { year: string; title: string; copy: string };

/** The fleet, smallest first, then corporate accounts and online booking.
 *  The years are the operator's to fill in. */
export function milestones(
  market: Market,
  brandName: string,
  fleet: FleetVehicle[],
): Milestone[] {
  const YEAR = "[Year]";
  const [first, ...rest] = [...fleet].sort(
    (a, b) => a.passengers - b.passengers,
  );
  const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
  return [
    ...(first
      ? [
          {
            year: YEAR,
            title: "Day one",
            copy: `${brandName} starts in ${market.city} with the ${first.name}.`,
          },
        ]
      : []),
    ...rest.map((v) => ({
      year: YEAR,
      title: `The ${v.name}`,
      copy: `Up to ${v.passengers} riders, for ${andList(v.bestFor.slice(0, 2).map(lower))}.`,
    })),
    {
      year: YEAR,
      title: "Corporate accounts",
      copy: "Businesses get one monthly invoice for every ride their people take.",
    },
    {
      year: YEAR,
      title: "Online booking",
      copy: "Book any time, day or night, with the price shown before you pay.",
    },
  ];
}

export type BeliefPromise = {
  when: string;
  title: string;
  copy: string;
  practice: string;
};

export function promises(market: Market): BeliefPromise[] {
  return [
    {
      when: "On the day",
      title: "On time is the minimum.",
      copy: `Being on time isn't the goal; it's the starting point. We plan around ${market.copy.planAround} so you never have to.`,
      practice: `We track every flight from takeoff, and your first ${AIRPORT_FREE_WAIT_MINUTES} minutes after landing are free.`,
    },
    {
      when: "Before you book",
      title: "The price is the price.",
      copy: `You see what your ride costs before you book. No surge after ${market.copy.noSurgeAfter}, and nothing added on the day that you didn't agree to.`,
      practice: "The booking tool shows your total before you pay.",
    },
    {
      when: "In the car",
      title: "Quiet professionals.",
      copy: "Our chauffeurs are there to make your trip easier, not to be part of it. Take calls, nap after a red-eye or celebrate loudly; the ride is yours.",
      practice:
        "A spotless car, the temperature set before you get in, and no small talk unless you want it.",
    },
  ];
}
