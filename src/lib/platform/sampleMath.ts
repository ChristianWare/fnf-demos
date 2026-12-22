// Shared by the sample bookings (sampleBookings.ts) and the sample months
// (sampleHistory.ts): places, road miles, prices and local times. No
// database here, so the schema upgrades can use it too.

import type { ServiceType, Vehicle } from "@prisma/client";
import { localToUtcIso, toLocalParts } from "@/lib/timezone";
import type { Market, MarketPlace } from "@/markets";

export type Spot = { address: string; lat: number; lng: number };

export const spot = (p: MarketPlace | Market["airports"][number]): Spot => ({
  address: `${p.name}, ${p.address}`,
  lat: p.lat,
  lng: p.lng,
});

/** Road miles between two points: straight line plus a quarter. */
export function roadMiles(a: Spot, b: Spot) {
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  const miles = 2 * 3958.8 * Math.asin(Math.sqrt(h));
  return Math.max(1, Math.round(miles * 1.25 * 10) / 10);
}

export function price(
  service: ServiceType,
  vehicle: Vehicle,
  miles: number,
  hours: number | null,
) {
  if (hours) {
    return hours * (service.perHourCents + vehicle.perHourCents);
  }
  const ride = Math.max(
    service.minFareCents,
    service.baseFeeCents + Math.round(service.perMileCents * miles),
  );
  return (
    ride + vehicle.baseFareCents + Math.round(vehicle.perMileCents * miles)
  );
}

/** A local time `days` from today in the market's time zone. */
export function localAt(market: Market, days: number, time: string) {
  const today = toLocalParts(new Date(), market.timeZone);
  const day = new Date(Date.UTC(today.y, today.m, today.d + days));
  const iso = day.toISOString().slice(0, 10);
  return new Date(localToUtcIso(iso, time, market.timeZone));
}

export const hoursBefore = (at: Date, hours: number) =>
  new Date(at.getTime() - hours * 3_600_000);
