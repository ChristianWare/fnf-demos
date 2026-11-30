// The market this demo is set in, for server components. Client components
// get the same market from useMarket() (MarketProvider, in the root layout).
//
// A demo (src/lib/platform/) has its own market and photos, picked when it
// was made. The main site uses the DEMO_MARKET, DEMO_HERO_IMAGE and
// DEMO_ABOUT_IMAGE env vars. (The "hero" upload kept its name from when it
// filled the home hero; the hero is now the market's video, and the photo
// goes in the home page's about intro.)

import { cache } from "react";
import {
  HOME_PHOTO,
  STORY_PHOTO,
  marketById,
  type Market,
  type Photo,
} from "@/markets";
import { getDemoContext } from "@/lib/platform/context";

async function currentDemo() {
  const ctx = await getDemoContext();
  return ctx.kind === "demo" ? ctx.demo : null;
}

export const getMarket = cache(async (): Promise<Market> => {
  const demo = await currentDemo();
  return marketById(demo ? demo.marketId : process.env.DEMO_MARKET);
});

/** The two photos a demo can swap: the one in the home page's about intro
 *  and the one beside the numbers in the About page's story. Each is the
 *  prospect's own upload if there is one, or the default. */
export const getPhotos = cache(
  async (): Promise<{ home: Photo; story: Photo }> => {
    const [market, demo] = await Promise.all([getMarket(), currentDemo()]);
    const homeUrl = demo ? demo.heroUrl : process.env.DEMO_HERO_IMAGE;
    const storyUrl = demo ? demo.aboutUrl : process.env.DEMO_ABOUT_IMAGE;
    return {
      home: own(homeUrl, HOME_PHOTO, {
        alt: `Chauffeured car service in ${market.city}`,
      }),
      story: own(storyUrl, STORY_PHOTO, {
        alt: `Black car service in ${market.city}`,
      }),
    };
  },
);

/** An uploaded photo gets a plain alt: we don't know what's in it. */
function own(
  url: string | null | undefined,
  fallback: Photo,
  upload: { alt: string },
): Photo {
  const src = url?.trim();
  return src ? { src, alt: upload.alt } : fallback;
}
