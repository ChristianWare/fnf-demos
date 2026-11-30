// What a vehicle costs and the booking rules around it, in words, for the
// fleet pages. Prices come from Admin → Vehicle Categories (publicRates.ts)
// and rules from src/config/site.ts → booking, so the pages always match
// the booking tool.

import type { FleetRates } from "@/lib/booking/publicRates";
import {
  AIRPORT_FREE_WAIT_MINUTES,
  CANCELLATION_POLICY,
  CANCELLATION_POLICY_DETAIL,
  EXTRA_STOP_FEE_LABEL,
  HOURLY_MIN_HOURS,
  MEET_AND_GREET_FREE,
  usdShort,
} from "@/lib/booking/rules";

/** The big number on the booking card: "$95" "/hr", or "Call", or the
 *  passenger count until a vehicle category is linked. */
export function fleetPrice(
  rates: FleetRates | null,
  passengers: number,
): { eyebrow: string; value: string; unit: string; label: string } {
  if (rates?.callForPricing)
    return {
      eyebrow: "Pricing",
      value: "Call",
      unit: "",
      label: rates.callForPricingMessage || "For a custom quote",
    };
  if (rates?.hourlyRateCents)
    return {
      eyebrow: "Hourly from",
      value: usdShort(rates.hourlyRateCents),
      unit: "/hr",
      label: `${rates.hourlyMinHours}-hour minimum · up to ${passengers} passengers`,
    };
  if (rates?.oneWayFromCents)
    return {
      eyebrow: "One way from",
      value: usdShort(rates.oneWayFromCents),
      unit: "",
      label: `Up to ${passengers} passengers`,
    };
  return {
    eyebrow: "Seats",
    value: `Up to ${passengers}`,
    unit: "",
    label: "Passengers",
  };
}

/** "From $95/hr", for the fleet cards, or "" with no price yet. */
export function fleetFrom(rates: FleetRates | null | undefined): string {
  if (!rates || rates.callForPricing) return "";
  if (rates.hourlyRateCents)
    return `from ${usdShort(rates.hourlyRateCents)}/hr`;
  if (rates.oneWayFromCents) return `from ${usdShort(rates.oneWayFromCents)}`;
  return "";
}

/** The "Rates & booking" lines. */
export function fleetRateLines(rates: FleetRates | null): string[] {
  return [
    ...(rates?.callForPricing
      ? [rates.callForPricingMessage || "Call for a custom quote"]
      : [
          rates?.hourlyRateCents
            ? `By the hour from ${usdShort(rates.hourlyRateCents)}/hr, ${rates.hourlyMinHours}-hour minimum${
                rates.hourlyMinimumCents
                  ? ` (from ${usdShort(rates.hourlyMinimumCents)} total)`
                  : ""
              }`
            : `Hourly bookings: ${HOURLY_MIN_HOURS}-hour minimum`,
          ...(rates?.oneWayFromCents
            ? [`One-way rides from ${usdShort(rates.oneWayFromCents)}`]
            : []),
          ...(rates?.airportFromCents
            ? [`Airport transfers from ${usdShort(rates.airportFromCents)}`]
            : []),
        ]),
    `Airport pickups: up to ${AIRPORT_FREE_WAIT_MINUTES} minutes of free wait after your flight lands`,
    `Meet & greet inside baggage claim: ${MEET_AND_GREET_FREE ? "free" : "available"}`,
    `Extra stops: ${EXTRA_STOP_FEE_LABEL}`,
    "No surge pricing. Your exact price shows in the booking tool before you book.",
  ];
}

/** The "Policies" lines: cancellation, then the vehicle's own notes. */
export function fleetPolicyLines(policyNotes: string[] = []): string[] {
  return [CANCELLATION_POLICY, CANCELLATION_POLICY_DETAIL, ...policyNotes];
}
