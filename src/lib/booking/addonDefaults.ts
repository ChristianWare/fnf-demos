// The add-ons every service starts with (Admin → Services → a service →
// Add-ons), used when a demo is made, when an older demo is upgraded
// (src/lib/platform/schemaUpgrades.ts) and by scripts/setup-addons.ts.
//
//   - Every service that isn't hourly: "Extra stop", $15 per stop. A
//     service without one takes no extra stops.
//   - Airport pickups: "Meet & Greet", free when the site says meet & greet
//     is free (SITE.booking.meetAndGreetFree), else $15. Paid to the driver
//     in full when it has a price.
//
// Prices can be changed (or the add-ons removed) in the admin afterwards.

import { SITE } from "@/config/site";

export const DEFAULT_STOP_CENTS = 1500;
export const DEFAULT_MEET_GREET_CENTS = SITE.booking.meetAndGreetFree
  ? 0
  : 1500;

type ServiceLike = {
  id: string;
  pricingStrategy: string;
  airportLeg: string;
  addons?: { type: string }[];
};

export type DefaultAddon = {
  serviceTypeId: string;
  type: "EXTRA_STOP" | "MEET_GREET";
  label: string;
  description: string | null;
  priceCents: number;
  perItem: boolean;
  maxQuantity: number;
  toDriver: boolean;
  active: boolean;
  sortOrder: number;
};

/** The default add-ons this service doesn't have yet. */
export function missingDefaultAddons(s: ServiceLike): DefaultAddon[] {
  const has = (t: string) => (s.addons ?? []).some((a) => a.type === t);
  const out: DefaultAddon[] = [];
  if (s.pricingStrategy !== "HOURLY" && !has("EXTRA_STOP")) {
    out.push({
      serviceTypeId: s.id,
      type: "EXTRA_STOP",
      label: "Extra stop",
      description: null,
      priceCents: DEFAULT_STOP_CENTS,
      perItem: true,
      maxQuantity: 1,
      toDriver: false,
      active: true,
      sortOrder: 0,
    });
  }
  if (s.airportLeg === "PICKUP" && !has("MEET_GREET")) {
    out.push({
      serviceTypeId: s.id,
      type: "MEET_GREET",
      label: "Meet & Greet",
      description:
        "Your chauffeur meets you inside baggage claim with a name sign.",
      priceCents: DEFAULT_MEET_GREET_CENTS,
      perItem: false,
      maxQuantity: 1,
      toDriver: true,
      active: true,
      sortOrder: 1,
    });
  }
  return out;
}
