// The blog, worded for the demo's market and operator.
//
// Posts in content/blog/ are written once for every market, with
// {{tokens}} where the city, airport or operator's name goes:
// "Black Car vs. Uber Black vs. Taxi from {{airport}}". Pages read posts
// through here, never straight from src/lib/blog.ts, so a Chicago demo
// says O'Hare and a Phoenix demo says Sky Harbor.
//
// Tokens (an unknown one is left as written, so a typo shows on the page):
//   {{city}} {{state}} {{region}} {{center}} {{brand}}
//   {{airport}} {{airportName}} {{airportCode}}
//   {{area}} {{areaTime}}: the most booked area and its drive time from
//     the main airport
//   {{venues}}: the market's big event venues, "A, B and C"
//   {{bookEarlyFor}}: "the Phoenix Open, spring training and holidays"
//   {{dayTrip}} {{dayTripTime}}: the first road trip, "about 2 hours each way"
//   {{freeWait}} {{hourlyMin}} {{meetGreet}}: booking rules

import "server-only";
import { cache } from "react";
import {
  extractHeadings,
  getAllPosts,
  getPostBySlug,
  type BlogPost,
} from "@/lib/blog";
import { getMarket } from "@/lib/market";
import { getBrand } from "@/lib/brand";
import { andList, type Market } from "@/markets";
import {
  AIRPORT_FREE_WAIT_MINUTES,
  HOURLY_MIN_HOURS,
  MEET_AND_GREET_FREE,
} from "@/lib/booking/rules";

export type PostTokens = Record<string, string>;

/** The area riders book most: the one tagged, else the first that isn't
 *  the center itself. */
function busiestArea(market: Market) {
  return (
    market.areas.find((a) => a.tag) ??
    market.areas.find((a) => a.fromCenter !== "Here") ??
    market.areas[0]
  );
}

export function postTokens(market: Market, brandName: string): PostTokens {
  const airport = market.airports[0];
  const area = busiestArea(market);
  const trip = market.copy.roadTrips[0];
  const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
  return {
    city: market.city,
    state: market.state,
    region: market.region,
    center: market.center,
    brand: brandName,
    airport: airport?.shortName ?? `the ${market.city} airport`,
    airportName: airport?.name ?? `the ${market.city} airport`,
    airportCode: airport?.code ?? "",
    area: area?.name ?? market.city,
    areaTime: area?.fromAirport ?? "",
    venues: andList(market.copy.pages.eventVenues),
    bookEarlyFor: market.copy.bookEarlyFor,
    dayTrip: trip?.name ?? "the next city over",
    dayTripTime: trip ? lower(trip.copy) : "a few hours each way",
    freeWait: String(AIRPORT_FREE_WAIT_MINUTES),
    hourlyMin: String(HOURLY_MIN_HOURS),
    meetGreet: MEET_AND_GREET_FREE ? "at no extra charge" : "as an add-on",
  };
}

export function fillTokens(text: string, tokens: PostTokens): string {
  return text.replace(/\{\{\s*(\w+)\s*\}\}/g, (all, key: string) =>
    key in tokens ? tokens[key] : all,
  );
}

export function localizePost(post: BlogPost, tokens: PostTokens): BlogPost {
  const fill = (s: string) => fillTokens(s, tokens);
  const content = fill(post.content);
  return {
    ...post,
    title: fill(post.title),
    excerpt: post.excerpt ? fill(post.excerpt) : undefined,
    content,
    headings: extractHeadings(content),
    coverImage: post.coverImage
      ? { ...post.coverImage, alt: fill(post.coverImage.alt ?? "") }
      : undefined,
    relatedLink: post.relatedLink
      ? {
          label: post.relatedLink.label && fill(post.relatedLink.label),
          href: post.relatedLink.href,
        }
      : undefined,
  };
}

export const getPostTokens = cache(async (): Promise<PostTokens> => {
  const [market, brand] = await Promise.all([getMarket(), getBrand()]);
  return postTokens(market, brand.name);
});

/** Every post, newest first, worded for this demo. */
export async function getLocalPosts(): Promise<BlogPost[]> {
  const tokens = await getPostTokens();
  return getAllPosts().map((p) => localizePost(p, tokens));
}

/** One post worded for this demo, or null (drafts too, in production). */
export async function getLocalPost(slug: string): Promise<BlogPost | null> {
  const post = getPostBySlug(slug);
  if (!post || (process.env.NODE_ENV === "production" && post.draft))
    return null;
  return localizePost(post, await getPostTokens());
}

export function postDate(iso: string, month: "long" | "short" = "long") {
  return new Date(iso).toLocaleDateString("en-US", {
    month,
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
