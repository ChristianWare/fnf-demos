/* eslint-disable @typescript-eslint/no-explicit-any */
import { bookingLinkPrefill } from "@/lib/booking/linkPrefill";
import { getMarket } from "@/lib/market";
import { withMarketAirports } from "@/lib/marketAirports";
import { vehicleImage } from "@/lib/booking/vehicleImage";
import { PUBLIC_VEHICLE_WHERE } from "@/lib/booking/partnerVehicles";
import { db } from "@/lib/db";
import { auth } from "../../../auth";
import BookingWizard from "@/components/BookingPage/BookWizard/BookWizard";
import Nav from "@/components/shared/Nav/Nav";
import { getCompanySettings } from "../../../actions/admin/companySettings";
import DirtyFormProvider from "@/components/shared/DirtyFormProvider/DirtyFormProvider";
import type { Metadata } from "next";
import { SITE } from "@/config/site";
import { getDesign } from "@/lib/design";
import RoseBookIntro from "@/designs/rose/RoseBookPage/RoseBookIntro";
import roseBook from "@/designs/rose/RoseBookPage/RoseBook.module.css";
import nier from "@/designs/nier/NierTheme.module.css";
import NierBookingIntro from "@/designs/nier/NierBooking/BookingPageIntro/BookingPageIntro";
import NierBookingWizard from "@/designs/nier/NierBooking/BookWizard/BookWizard";
import { getBrand } from "@/lib/brand";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const market = await getMarket();
  return {
    title: "Book Your Ride",
    description: `Book your black car, SUV or Sprinter online in minutes. Flat rates, flight tracking and a chauffeur who waits, anywhere in ${market.region}.`,
    alternates: { canonical: `${SITE.url}/book` },
  };
}

export default async function BookPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  // A share link (/book?code=SUMMER26) fills in the discount code.
  const sp = (await searchParams) ?? {};
  const initialDiscountCode =
    typeof sp.code === "string" ? sp.code.slice(0, 30) : undefined;
  // ✅ Get current user session
  const session = await auth();
  const userId = (session?.user as { id?: string } | null)?.id ?? null;

  // ✅ Fetch user's phone if logged in
  let userPhone: string | null = null;
  if (userId) {
    const user = await db.user.findUnique({
      where: { id: userId },
      select: { phone: true },
    });
    userPhone = user?.phone ?? null;
  }

  const companySettings = await getCompanySettings();

  const TIMEZONE_SHORT_LABELS: Record<string, string> = {
    "America/Phoenix": "Phoenix, AZ (MST)",
    "America/New_York": "Eastern (ET)",
    "America/Chicago": "Central (CT)",
    "America/Denver": "Mountain (MT)",
    "America/Los_Angeles": "Pacific (PT)",
    "America/Anchorage": "Alaska (AKT)",
    "Pacific/Honolulu": "Hawaii (HST)",
  };

  const companyTimezoneLabel =
    TIMEZONE_SHORT_LABELS[companySettings.timezone] ?? companySettings.timezone;

  const serviceTypesRaw = await db.serviceType.findMany({
    where: { active: true },
    orderBy: { sortOrder: "asc" },
    select: {
      id: true,
      name: true,
      slug: true,
      pricingStrategy: true,

      // pricing
      minFareCents: true,
      baseFeeCents: true,
      perMileCents: true,
      perMinuteCents: true,
      perHourCents: true,
      minHours: true, // ✅ NEW

      active: true,
      sortOrder: true,

      // ✅ airport behavior
      airportLeg: true,
      airports: {
        where: {
          active: true,
        },
        orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
        select: {
          id: true,
          name: true,
          iata: true,
          address: true,
          placeId: true,
          lat: true,
          lng: true,
        },
      },

      addons: {
        where: { active: true },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
        select: {
          id: true,
          type: true,
          label: true,
          description: true,
          priceCents: true,
          perItem: true,
          maxQuantity: true,
          toDriver: true,
        },
      },
      // ✅ NEW: Include fees
      fees: {
        where: { active: true },
        orderBy: { sortOrder: "asc" },
        select: {
          id: true,
          label: true,
          amountCents: true,
        },
      },
    },
  });

  // ✅ Convert Decimal -> number so props are safe for Client Components.
  // Airport services list the market's airports (src/lib/marketAirports.ts).
  const market = await getMarket();
  const serviceTypes = withMarketAirports(
    serviceTypesRaw.map((s) => ({
      ...s,
      airports: (s.airports ?? []).map((a) => ({
        ...a,
        lat: a.lat == null ? null : Number(a.lat),
        lng: a.lng == null ? null : Number(a.lng),
      })),
      // ✅ NEW: Include fees (already plain objects, no conversion needed)
      fees: s.fees ?? [],
      addons: s.addons ?? [],
    })),
    market,
  );

  // A link like /book?trip=from-airport&airport=LAS opens the tool filled in.
  const initialPrefill = bookingLinkPrefill(sp, serviceTypes);

  const vehicleRows = await db.vehicle.findMany({
    where: PUBLIC_VEHICLE_WHERE,
    orderBy: { sortOrder: "asc" },
    select: {
      id: true,
      name: true,
      description: true,
      capacity: true,
      luggageCapacity: true,
      imageUrl: true,
      fleetSlug: true,

      minHours: true,

      baseFareCents: true,
      perMileCents: true,
      perMinuteCents: true,
      perHourCents: true,

      active: true,
      sortOrder: true,
      callForPricing: true,
      callForPricingMessage: true,
    },
  });
  // Every category gets a photo: the admin's upload, or the fleet photo
  // that matches it (src/lib/booking/vehicleImage.ts).
  const vehicles = vehicleRows.map((v) => ({
    ...v,
    imageUrl: vehicleImage(v),
  }));

  const phone = companySettings.dispatchPhone || SITE.phone.display;
  const phoneTel = companySettings.dispatchPhoneRaw
    ? `+1${companySettings.dispatchPhoneRaw}`
    : SITE.phone.tel;
  const wizard = (
    <BookingWizard
      serviceTypes={serviceTypes as any}
      vehicles={vehicles as any}
      userPhone={userPhone}
      companyTimezone={companySettings.timezone}
      companyTimezoneLabel={companyTimezoneLabel}
      initialDiscountCode={initialDiscountCode}
      initialPrefill={initialPrefill}
    />
  );

  // Rosé: its own intro, and the same booking tool dressed in Rosé's
  // colours, type and corners (RoseBook.module.css).
  if ((await getDesign()) === "rose") {
    return (
      <DirtyFormProvider design='rose'>
        <main>
          <RoseBookIntro phone={phone} phoneTel={phoneTel} />
          <div className={`${roseBook.tokens} ${roseBook.wizard}`}>
            {wizard}
          </div>
        </main>
      </DirtyFormProvider>
    );
  }

  // Classic: Nier Transportation's booking page (src/designs/nier), its
  // photo card and its booking tool, in its own colours and type.
  const brand = await getBrand();
  return (
    <DirtyFormProvider>
      <main>
        <Nav variant='dark' />
        <div className={nier.theme}>
          <NierBookingIntro business={brand.name} />
          <NierBookingWizard
            serviceTypes={serviceTypes as any}
            vehicles={vehicles as any}
            userPhone={userPhone}
            companyTimezone={companySettings.timezone}
            companyTimezoneLabel={companyTimezoneLabel}
            initialDiscountCode={initialDiscountCode}
            initialPrefill={initialPrefill}
          />
        </div>
      </main>
    </DirtyFormProvider>
  );
}
