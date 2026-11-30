// The operator's name and logo, for server components. They come from
// Admin → Company Settings (falling back to src/config/site.ts), so a demo
// shows the prospect's own business without a code change. Client
// components get the same from useBrand() (BrandProvider, root layout).

import { cache } from "react";
import { SITE } from "@/config/site";
import { SITE_BRAND, type Brand } from "./brandShared";
import type { Market } from "@/markets";
import { getCompanySettings } from "../../actions/admin/companySettings";

export type { Brand, SocialKey } from "./brandShared";
export { SITE_BRAND } from "./brandShared";

export const getBrand = cache(async (): Promise<Brand> => {
  // If the database can't be reached, the site still renders with the
  // details from src/config/site.ts.
  const s = await getCompanySettings().catch(() => null);
  if (!s) return SITE_BRAND;
  const social: Brand["social"] = (
    [
      ["instagram", "Instagram", s.instagramUrl],
      ["facebook", "Facebook", s.facebookUrl],
      ["linkedin", "LinkedIn", s.linkedinUrl],
      ["twitter", "X (Twitter)", s.twitterUrl],
      ["tiktok", "TikTok", s.tiktokUrl],
      ["youtube", "YouTube", s.youtubeUrl],
      ["yelp", "Yelp", s.yelpUrl],
      ["google", "Google", s.googleBusinessUrl],
    ] as const
  )
    .filter(([, , href]) => href?.trim())
    .map(([key, label, href]) => ({ key, label, href: href.trim() }));
  return {
    name: s.companyName?.trim() || SITE.name,
    logoUrl: s.logoUrl?.trim() || "",
    phone: {
      display: s.dispatchPhone?.trim() || SITE.phone.display,
      tel: s.dispatchPhoneRaw?.trim()
        ? `+1${s.dispatchPhoneRaw.trim()}`
        : SITE.phone.tel,
    },
    email: s.supportEmail?.trim() || SITE.email.support,
    social,
  };
});

/** The office's street, unless it's still the template's placeholder
 *  ("123 Main St"): then "", and the site shows only the city. */
export function officeStreet(saved: string | null | undefined) {
  const street = saved?.trim() ?? "";
  return street === SITE.address.street ? "" : street;
}

/** The office's city line: the one in Company Settings, unless it's still
 *  the template's placeholder (src/config/site.ts), then the market's
 *  ("Las Vegas, NV"), so a demo never shows another city. */
export function officeCity(saved: string | null | undefined, market: Market) {
  const placeholder = `${SITE.address.city}, ${SITE.address.state} ${SITE.address.zip}`;
  return saved && saved !== placeholder ? saved : market.label;
}
