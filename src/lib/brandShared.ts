// The operator's brand: its shape and the fallback from src/config/site.ts.
// No server imports, so client components (BrandProvider) can use it too.
// getBrand() in brand.ts fills it from Admin → Company Settings.

import { SITE } from "@/config/site";

export type Brand = {
  /** "SS Black Car". */
  name: string;
  /** An uploaded logo (Company Settings → Branding), or "" for none. */
  logoUrl: string;
  /** Dispatch phone: "(602) 555-0147" and "+16025550147". */
  phone: { display: string; tel: string };
  /** Where riders write to. */
  email: string;
  /** Social profiles that are filled in. */
  social: { key: SocialKey; label: string; href: string }[];
};

export type SocialKey =
  | "instagram"
  | "facebook"
  | "linkedin"
  | "twitter"
  | "tiktok"
  | "youtube"
  | "yelp"
  | "google";

/** The fallback when there are no settings (and outside BrandProvider). */
export const SITE_BRAND: Brand = {
  name: SITE.name,
  logoUrl: "",
  phone: { display: SITE.phone.display, tel: SITE.phone.tel },
  email: SITE.email.support,
  social: [],
};
