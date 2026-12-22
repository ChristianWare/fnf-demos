// Five months of sample business behind a demo, so the admin, the reports
// and the driver and rider screens look like a company that's been running
// a while: from the first of the month three months back to the end of next
// month (a demo made on December 22 gets September to January). Rides grow
// month by month, past ones mostly driven and paid (a few cancelled and
// refunded, a few no-shows), coming ones paid and assigned, paid and
// waiting for a driver, waiting for payment or waiting for review.
//
// Four more drivers (five with Sample Driver), each with a profile, the
// fleet's vehicles as numbered units, and thirty sample riders plus guests.
// Every sample person's email ends in @sample.example: that's also how a
// demo knows it has its months (hasSampleHistory). Nobody here can log in.
//
// Places come from the market (its airports, two hotels and its convention
// venue), times are the market's local time, and prices are the demo's own
// rates (sampleMath.ts). The numbers are made up; it's a demo.
//
// Takes the client to write with (no `db` import), so the schema upgrades
// can add the months to demos made before this (schemaUpgrades.ts).

import { randomUUID } from "node:crypto";
import {
  BookingStatus,
  PaymentStatus,
  Role,
  type Prisma,
  type PrismaClient,
} from "@prisma/client";
import { formatPhone } from "@/lib/phone";
import { localToUtcIso, toLocalParts } from "@/lib/timezone";
import type { Market } from "@/markets";
import { price, roadMiles, spot, type Spot } from "./sampleMath";

type Client = Prisma.TransactionClient;

export const SAMPLE_DOMAIN = "sample.example";

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** Rides per month, oldest first: three months back, last month, this
 *  month (the whole month, past and coming), next month (booked ahead). */
const RIDES_PER_MONTH = [46, 57, 69, 82, 30];

const DRIVERS = ["Marcus Hale", "Elena Ruiz", "Darnell Brooks", "Priya Shah"];

const RIDERS = [
  "Jordan Ellis",
  "Avery Collins",
  "Samantha Price",
  "Michael Grant",
  "Olivia Bennett",
  "Daniel Kim",
  "Rachel Moore",
  "Chris Navarro",
  "Natalie Ford",
  "Kevin Walsh",
  "Isabella Cruz",
  "Brian Foster",
  "Hannah Lee",
  "Victor Alvarez",
  "Lauren Hayes",
  "Andre Thompson",
  "Megan Clark",
  "Tyler Morgan",
  "Sofia Ramirez",
  "Ethan Parker",
  "Grace Turner",
  "Omar Haddad",
  "Chloe Bishop",
  "Nathan Reed",
  "Emily Carter",
  "Jason Wright",
  "Maya Patel",
  "Ryan Sullivan",
  "Zoe Mitchell",
  "Lucas Bennett",
];

const GUESTS = [
  "Alex Romero",
  "Jamie Fisher",
  "Casey Nguyen",
  "Dana Whitfield",
  "Riley Stone",
  "Morgan Pierce",
  "Quinn Harper",
  "Sydney Blake",
  "Cameron Diaz-Lopez",
  "Parker Lane",
  "Reese Holloway",
  "Drew Castillo",
];

const AIRLINES: [string, string][] = [
  ["American", "AA"],
  ["Delta", "DL"],
  ["United", "UA"],
  ["Southwest", "WN"],
  ["JetBlue", "B6"],
  ["Alaska", "AS"],
];

const REQUESTS = [
  "Child seat for a 3-year-old, please.",
  "Please have water in the car.",
  "Meet at baggage claim with a name sign.",
  "Two stops on the way: pick up a colleague.",
  "Quiet ride, please: I'll be on calls.",
  "Anniversary dinner, flowers in the back if possible.",
];

/** A repeatable random generator, so a demo's months look the same each
 *  time they're made. */
function generator(seed: number) {
  let s = seed;
  const next = () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    between: (min: number, max: number) =>
      Math.floor(next() * (max - min + 1)) + min,
    pick: <T>(list: readonly T[]): T => list[Math.floor(next() * list.length)],
    chance: (p: number) => next() < p,
  };
}

const seedOf = (text: string) =>
  [...text].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) | 0, 7);

const newId = () => `s${randomUUID().replace(/-/g, "").slice(0, 24)}`;

const slugEmail = (name: string) =>
  `${name
    .toLowerCase()
    .replace(/[^a-z]+/g, ".")
    .replace(/^\.|\.$/g, "")}@${SAMPLE_DOMAIN}`;

const pad = (n: number) => String(n).padStart(2, "0");

/** Whether this demo already has its sample months. */
export async function hasSampleHistory(client: Client) {
  const n = await client.user.count({
    where: { email: { endsWith: `@${SAMPLE_DOMAIN}` } },
  });
  return n > 0;
}

export async function seedSampleHistory(
  client: Client,
  market: Market,
  people: { adminId: string; driverId: string; riderId: string },
) {
  const r = generator(seedOf(market.id));
  const now = new Date();
  const tz = market.timeZone;

  const services = await client.serviceType.findMany();
  const vehicles = await client.vehicle.findMany();
  const service = (slug: string) => services.find((s) => s.slug === slug);
  const vehicle = (slug: string) => vehicles.find((v) => v.fleetSlug === slug);
  if (!services.length || !vehicles.length) return;

  // ── The window: the 1st of the month three months back to the end of
  //    next month, in the market's time zone ──
  const today = toLocalParts(now, tz);
  const months = RIDES_PER_MONTH.map((count, i) => {
    const first = new Date(Date.UTC(today.y, today.m - 3 + i, 1));
    const days = new Date(
      Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0),
    ).getUTCDate();
    return { first, days, count };
  });
  const windowStart = new Date(
    localToUtcIso(months[0].first.toISOString().slice(0, 10), "00:00", tz),
  );

  // ── People ──
  const phone = () =>
    formatPhone(
      `${market.areaCode}555${pad(r.between(1, 99))}${pad(r.between(0, 99))}`,
    );

  const drivers = [
    { id: people.driverId, name: "Sample Driver", payPercent: 60 },
    ...DRIVERS.map((name) => ({
      id: newId(),
      name,
      payPercent: r.pick([55, 60, 60, 65]),
    })),
  ];
  const riders = RIDERS.map((name) => ({
    id: newId(),
    name,
    // Joined over the five months before the window and through it, so
    // new customers keep coming.
    joinedAt: new Date(
      windowStart.getTime() +
        r.between(
          -150,
          Math.max(10, (now.getTime() - windowStart.getTime()) / DAY - 7),
        ) *
          DAY,
    ),
  }));
  // Sample Rider (the rider login) books often, so their history fills up.
  const sampleRider = {
    id: people.riderId,
    name: "Sample Rider",
    joinedAt: new Date(windowStart.getTime() - 30 * DAY),
  };

  await client.user.createMany({
    data: [
      ...drivers.slice(1).map((d) => ({
        id: d.id,
        name: d.name,
        email: slugEmail(d.name),
        phone: phone(),
        roles: [Role.DRIVER],
        emailVerified: new Date(windowStart.getTime() - 200 * DAY),
        createdAt: new Date(windowStart.getTime() - r.between(90, 400) * DAY),
      })),
      ...riders.map((u) => ({
        id: u.id,
        name: u.name,
        email: slugEmail(u.name),
        phone: phone(),
        roles: [Role.USER],
        emailVerified: u.joinedAt,
        createdAt: u.joinedAt,
      })),
    ],
    skipDuplicates: true,
  });

  const haveProfile = await client.driverProfile.findMany({
    where: { userId: { in: drivers.map((d) => d.id) } },
    select: { userId: true },
  });
  await client.driverProfile.createMany({
    data: drivers
      .filter((d) => !haveProfile.some((p) => p.userId === d.id))
      .map((d) => ({
        userId: d.id,
        payPercent: d.payPercent,
        legalName: d.name,
        w9ReceivedAt: new Date(
          windowStart.getTime() - r.between(30, 200) * DAY,
        ),
        licenseNumber: `D${r.between(1000000, 9999999)}`,
        licenseExpiresAt: new Date(now.getTime() + r.between(200, 900) * DAY),
        permitExpiresAt: new Date(now.getTime() + r.between(90, 400) * DAY),
        insuranceExpiresAt: new Date(now.getTime() + r.between(60, 300) * DAY),
        backgroundCheckAt: new Date(now.getTime() - r.between(30, 300) * DAY),
      })),
  });

  // ── The fleet as numbered vehicles ──
  const fleet = [
    { slug: "executive-sedan", count: 3 },
    { slug: "luxury-suv", count: 2 },
    { slug: "executive-sprinter", count: 1 },
  ];
  const units: { id: string; vehicleId: string }[] = [];
  for (const f of fleet) {
    const v = vehicle(f.slug);
    if (!v) continue;
    for (let i = 1; i <= f.count; i++) {
      units.push({ id: newId(), vehicleId: v.id });
    }
  }
  await client.vehicleUnit.createMany({
    data: units.map((u, i) => {
      const v = vehicles.find((x) => x.id === u.vehicleId)!;
      const n = units
        .slice(0, i + 1)
        .filter((x) => x.vehicleId === u.vehicleId).length;
      return {
        id: u.id,
        name: `${v.name} ${pad(n)}`,
        plate: `${market.stateCode}-${r.between(100, 999)}${String.fromCharCode(65 + r.between(0, 25))}${String.fromCharCode(65 + r.between(0, 25))}`,
        categoryId: v.id,
      };
    }),
  });

  // ── Places ──
  const commercial = market.airports.filter((a) => a.kind === "commercial");
  const privateFields = market.airports.filter((a) => a.kind === "private");
  const places = market.places.map(spot);
  const airportSpot = () =>
    privateFields.length && r.chance(0.12)
      ? spot(r.pick(privateFields))
      : spot(r.pick(commercial.length ? commercial : market.airports));

  // ── Rides ──
  const bookings: Prisma.BookingCreateManyInput[] = [];
  const payments: Prisma.PaymentCreateManyInput[] = [];
  const assignments: Prisma.AssignmentCreateManyInput[] = [];
  const events: Prisma.BookingStatusEventCreateManyInput[] = [];

  // A month's mix in fixed shares, shuffled, so each month looks alike and
  // the months grow steadily instead of jumping around.
  const shares = <T>(count: number, parts: [T, number][]) => {
    const list: T[] = [];
    for (const [value, share] of parts) {
      for (let i = 0; i < Math.round(count * share); i++) list.push(value);
    }
    while (list.length < count) list.push(parts[0][0]);
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(r.next() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list.slice(0, count);
  };

  for (const month of months) {
    const kinds = shares(month.count, [
      ["airport-pickup", 0.36],
      ["airport-dropoff", 0.3],
      ["point-to-point", 0.2],
      ["hourly", 0.14],
    ]);
    const vehicleSlugs = shares(month.count, [
      ["executive-sedan", 0.55],
      ["luxury-suv", 0.36],
      ["executive-sprinter", 0.09],
    ]);
    for (let n = 0; n < month.count; n++) {
      // What kind of ride, and where
      const kind = kinds[n];
      const svc = service(kind);
      if (!svc) continue;

      const vSlug = vehicleSlugs[n];
      const veh = vehicle(vSlug);
      if (!veh) continue;
      const passengers =
        vSlug === "executive-sedan"
          ? r.between(1, 3)
          : vSlug === "luxury-suv"
            ? r.between(2, 6)
            : r.between(7, 13);

      let from: Spot;
      let to: Spot;
      if (kind === "airport-pickup") {
        from = airportSpot();
        to = r.pick(places);
      } else if (kind === "airport-dropoff") {
        from = r.pick(places);
        to = airportSpot();
      } else {
        from = r.pick(places);
        to = r.pick(places.filter((p) => p !== from));
      }
      const hours = kind === "hourly" ? r.between(2, 6) : null;
      const airportRide = kind.startsWith("airport");
      const luggage = airportRide
        ? Math.min(passengers + r.between(0, 2), 14)
        : r.between(0, 1);

      // When
      const day = r.between(1, month.days);
      const hour =
        kind === "airport-dropoff"
          ? r.between(4, 19)
          : kind === "airport-pickup"
            ? r.between(7, 23)
            : r.between(9, 21);
      const date = new Date(
        Date.UTC(month.first.getUTCFullYear(), month.first.getUTCMonth(), day),
      );
      const pickupAt = new Date(
        localToUtcIso(
          date.toISOString().slice(0, 10),
          `${pad(hour)}:${pad(r.pick([0, 15, 30, 45]))}`,
          tz,
        ),
      );
      // Leave the last few hours alone: nothing half-finished.
      const sinceNow = pickupAt.getTime() - now.getTime();
      if (sinceNow > -4 * HOUR && sinceNow < 3 * HOUR) continue;
      const past = sinceNow < 0;
      const daysAhead = sinceNow / DAY;

      // Status
      const roll = r.next();
      let status: BookingStatus;
      if (past) {
        status =
          roll < 0.89
            ? BookingStatus.COMPLETED
            : roll < 0.96
              ? BookingStatus.CANCELLED
              : BookingStatus.NO_SHOW;
      } else if (daysAhead <= 14) {
        status =
          roll < 0.55
            ? BookingStatus.ASSIGNED
            : roll < 0.83
              ? BookingStatus.CONFIRMED
              : roll < 0.92
                ? BookingStatus.PENDING_PAYMENT
                : BookingStatus.PENDING_REVIEW;
      } else {
        status =
          roll < 0.3
            ? BookingStatus.ASSIGNED
            : roll < 0.7
              ? BookingStatus.CONFIRMED
              : roll < 0.85
                ? BookingStatus.PENDING_PAYMENT
                : BookingStatus.PENDING_REVIEW;
      }

      // When it was booked: 1–14 days before pickup, never in the future
      const bookedAt = new Date(
        Math.min(
          pickupAt.getTime() - r.between(1, 14) * DAY - r.between(0, 10) * HOUR,
          now.getTime() - r.between(30, 6 * 24 * 60) * MINUTE,
        ),
      );

      // Who: a rider who'd joined by then (Sample Rider often), or a guest
      const known = [sampleRider, ...riders].filter(
        (u) => u.joinedAt < bookedAt,
      );
      const rider =
        r.chance(0.7) && known.length
          ? r.chance(0.12)
            ? sampleRider
            : r.pick(known)
          : null;
      const guestName = rider ? null : r.pick(GUESTS);

      // Price
      const miles = roadMiles(from, to);
      const minutes = Math.round((miles / 32) * 60 + 8);
      const total = price(svc, veh, miles, hours);

      const id = newId();
      const reviewed = status !== BookingStatus.PENDING_REVIEW;
      const isPaid =
        status !== BookingStatus.PENDING_REVIEW &&
        status !== BookingStatus.PENDING_PAYMENT;
      const paidAt = isPaid
        ? new Date(
            Math.min(
              bookedAt.getTime() + r.between(1, 20) * HOUR,
              pickupAt.getTime() - 2 * HOUR,
              now.getTime() - 10 * MINUTE,
            ),
          )
        : null;
      const tip =
        status === BookingStatus.COMPLETED && r.chance(0.6)
          ? Math.round((total * r.pick([0.15, 0.18, 0.2])) / 100) * 100
          : 0;
      const cancelledAt =
        status === BookingStatus.CANCELLED
          ? new Date(
              Math.min(
                pickupAt.getTime() - r.between(6, 48) * HOUR,
                now.getTime() - 5 * MINUTE,
              ),
            )
          : null;

      const flight =
        kind === "airport-pickup" &&
        !privateFields.some((a) => from.address.startsWith(a.name))
          ? (() => {
              const [airline, code] = r.pick(AIRLINES);
              return { airline, number: `${code}${r.between(120, 2899)}` };
            })()
          : null;

      bookings.push({
        id,
        userId: rider?.id ?? null,
        guestName,
        guestEmail: guestName ? slugEmail(guestName) : null,
        guestPhone: guestName ? phone() : null,
        serviceTypeId: svc.id,
        vehicleId: veh.id,
        status,
        pickupAt,
        passengers,
        luggage,
        hoursRequested: hours,
        hoursBilled: hours,
        pickupAddress: from.address,
        pickupLat: from.lat,
        pickupLng: from.lng,
        dropoffAddress: to.address,
        dropoffLat: to.lat,
        dropoffLng: to.lng,
        distanceMiles: miles,
        durationMinutes: hours ? hours * 60 : minutes,
        specialRequests: r.chance(0.15) ? r.pick(REQUESTS) : null,
        flightAirline: flight?.airline ?? null,
        flightNumber: flight?.number ?? null,
        flightScheduledAt: flight ? pickupAt : null,
        subtotalCents: total,
        totalCents: total,
        routeApproved: reviewed,
        priceApproved: reviewed,
        createdAt: bookedAt,
        updatedAt: cancelledAt ?? paidAt ?? bookedAt,
      });

      // Payment
      if (isPaid && paidAt) {
        payments.push({
          id: newId(),
          bookingId: id,
          status: cancelledAt ? PaymentStatus.REFUNDED : PaymentStatus.PAID,
          amountSubtotalCents: total,
          amountTotalCents: total,
          amountPaidCents: total + tip,
          amountRefundedCents: cancelledAt ? total : 0,
          tipCents: tip,
          currency: "usd",
          paidAt,
          refundedAt: cancelledAt,
          createdAt: new Date(paidAt.getTime() - 30 * MINUTE),
          // The admin counts refunds by when the payment last changed
          updatedAt: cancelledAt ?? paidAt,
        });
      } else if (status === BookingStatus.PENDING_PAYMENT) {
        payments.push({
          id: newId(),
          bookingId: id,
          status: PaymentStatus.PENDING,
          amountSubtotalCents: total,
          amountTotalCents: total,
          currency: "usd",
          createdAt: new Date(
            Math.min(
              bookedAt.getTime() + r.between(1, 6) * HOUR,
              now.getTime() - 5 * MINUTE,
            ),
          ),
        });
      }

      // Driver
      const driven =
        status === BookingStatus.COMPLETED ||
        status === BookingStatus.NO_SHOW ||
        status === BookingStatus.ASSIGNED;
      const driver = r.pick(drivers);
      const assignedAt = paidAt
        ? new Date(
            Math.min(
              paidAt.getTime() + r.between(1, 12) * HOUR,
              pickupAt.getTime() - HOUR,
              now.getTime() - 5 * MINUTE,
            ),
          )
        : null;
      if (driven && assignedAt) {
        const unitChoices = units.filter((u) => u.vehicleId === veh.id);
        assignments.push({
          id: newId(),
          bookingId: id,
          driverId: driver.id,
          vehicleUnitId: unitChoices.length ? r.pick(unitChoices).id : null,
          assignedById: people.adminId,
          assignedAt,
          driverPaymentCents: Math.round((total * driver.payPercent) / 100),
          driverTipCents: status === BookingStatus.COMPLETED ? tip : null,
        });
      }

      // The status history
      events.push({
        id: newId(),
        bookingId: id,
        status: BookingStatus.PENDING_REVIEW,
        eventType: "STATUS_CHANGE",
        createdAt: bookedAt,
      });
      if (reviewed) {
        events.push({
          id: newId(),
          bookingId: id,
          status: BookingStatus.PENDING_PAYMENT,
          eventType: "STATUS_CHANGE",
          createdById: people.adminId,
          createdAt: new Date(bookedAt.getTime() + r.between(10, 90) * MINUTE),
        });
      }
      if (paidAt) {
        events.push({
          id: newId(),
          bookingId: id,
          status: BookingStatus.CONFIRMED,
          eventType: "PAYMENT_RECEIVED",
          metadata: { method: "card", amountCents: total, currency: "usd" },
          createdAt: paidAt,
        });
      }
      if (driven && assignedAt) {
        events.push({
          id: newId(),
          bookingId: id,
          status: BookingStatus.ASSIGNED,
          eventType: "DRIVER_ASSIGNED",
          metadata: { driverId: driver.id, driverName: driver.name },
          createdById: people.adminId,
          createdAt: assignedAt,
        });
      }
      if (
        status === BookingStatus.COMPLETED ||
        status === BookingStatus.NO_SHOW
      ) {
        events.push({
          id: newId(),
          bookingId: id,
          status,
          eventType: "STATUS_CHANGE",
          createdById: driver.id,
          createdAt: new Date(
            pickupAt.getTime() +
              (status === BookingStatus.COMPLETED
                ? ((hours ?? 0) * 60 || minutes + 15) * MINUTE
                : 45 * MINUTE),
          ),
        });
      }
      if (cancelledAt) {
        events.push({
          id: newId(),
          bookingId: id,
          status: BookingStatus.CANCELLED,
          eventType: "STATUS_CHANGE",
          metadata: { reason: "Plans changed", refundCents: total },
          createdById: people.adminId,
          createdAt: cancelledAt,
        });
      }
    }
  }

  await client.booking.createMany({ data: bookings });
  await client.payment.createMany({ data: payments });
  await client.assignment.createMany({ data: assignments });
  await client.bookingStatusEvent.createMany({ data: events });
}

/** Add the months once: under a lock, so two servers opening the same
 *  demo at once (or a visit while it's being made) can't add them twice. */
export async function addSampleHistory(
  client: PrismaClient,
  schema: string,
  market: Market,
  people: { adminId: string; driverId: string; riderId: string },
) {
  await client.$transaction(
    async (tx) => {
      await tx.$executeRawUnsafe(
        `SELECT pg_advisory_xact_lock(hashtext($1))`,
        `${schema}:sample-history`,
      );
      if (await hasSampleHistory(tx)) return;
      await seedSampleHistory(tx, market, people);
    },
    { maxWait: 15_000, timeout: 90_000 },
  );
}
