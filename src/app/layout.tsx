import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
// The Rosé design's rules: they only apply on <html data-design="rose">.
import "@/designs/rose/rose.css";

import Footer from "@/components/shared/Footer/Footer";
import RoseFooter from "@/designs/rose/RoseFooter/RoseFooter";
import SessionProviderWrap from "@/components/Providers/SessionProvider";
import ToastsProvider from "@/components/Providers/ToastsProvider";
import MarketProvider from "@/components/Providers/MarketProvider";
import SmoothScroll from "@/components/shared/SmoothScroll/SmoothScroll";
import ScrollToTop from "@/components/shared/ScrollToTop/ScrollToTop";
import TopBar from "@/components/shared/TopBar/TopBar";
import PlausibleProvider from "next-plausible";
import { SITE } from "@/config/site";
import { buildBusinessSchema } from "@/lib/schema";
import { getCompanySettings } from "../../actions/admin/companySettings";
import { getMarket } from "@/lib/market";
import { getBrand } from "@/lib/brand";
import { getDemoContext } from "@/lib/platform/context";
import { getDesign } from "@/lib/design";
import DemoEnded from "@/components/Platform/DemoEnded/DemoEnded";
import DemoBadge from "@/components/Platform/DemoBadge/DemoBadge";
import BrandProvider from "@/components/Providers/BrandProvider";

// The site's fonts (the Mesa Midnight design): Creato Display for
// everything, IBM Plex Mono for small labels.
const CreatoDisplayExtraBold = localFont({
  src: "../../public/fonts/CreatoDisplay-ExtraBold.otf",
  variable: "--CreatoDisplayExtraBold",
  display: "swap",
});

const CreatoDisplayBold = localFont({
  src: "../../public/fonts/CreatoDisplay-Bold.otf",
  variable: "--CreatoDisplayBold",
  display: "swap",
});

const CreatoDisplayMedium = localFont({
  src: "../../public/fonts/CreatoDisplay-Medium.otf",
  variable: "--CreatoDisplayMedium",
  display: "swap",
});

const CreatoDisplayRegular = localFont({
  src: "../../public/fonts/CreatoDisplay-Regular.otf",
  variable: "--CreatoDisplayRegular",
  display: "swap",
});

const IBMPlex = localFont({
  src: "../../public/fonts/IBMPlexMono-Medium.ttf",
  variable: "--IBMPlex",
  display: "swap",
});

// Sofia Sans: still used by the admin, dashboards and booking tool.
const SofiaSansExtraCondensedBold = localFont({
  src: "../../public/fonts/SofiaSansExtraCondensed-Bold.ttf",
  variable: "--SofiaSansExtraCondensedBold",
  display: "swap",
});

const SofiaSansExtraCondensedExtraBold = localFont({
  src: "../../public/fonts/SofiaSansExtraCondensed-ExtraBold.ttf",
  variable: "--SofiaSansExtraCondensedExtraBold",
  display: "swap",
});

const SofiaSansRegular = localFont({
  src: "../../public/fonts/SofiaSans-Regular.ttf",
  variable: "--SofiaSansRegular",
  display: "swap",
});

const SofiaSansLight = localFont({
  src: "../../public/fonts/SofiaSans-Light.ttf",
  variable: "--SofiaSansLight",
  display: "swap",
});

const SofiaSansBold = localFont({
  src: "../../public/fonts/SofiaSans-Bold.ttf",
  variable: "--SofiaSansBold",
  display: "swap",
});

// The Rosé design's fonts: Instrument Serif for headings, Plus Jakarta
// Sans for everything else. Not preloaded, so Classic pages never fetch
// them.
const InstrumentSerif = localFont({
  src: [
    {
      path: "../../public/fonts/InstrumentSerif-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/InstrumentSerif-Italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--InstrumentSerif",
  display: "swap",
  preload: false,
});

const PlusJakarta = localFont({
  src: [
    {
      path: "../../public/fonts/PlusJakartaSans-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/PlusJakartaSans-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--PlusJakarta",
  display: "swap",
  preload: false,
});

// Inter, the dashboards' font (the admin and the rider, driver and corporate
// dashboards, in Classic: ClassicTheme.module.css), as Nier's dashboards use.
// One family per weight, each declared for every weight ("100 900"), so a
// stylesheet that names the family gets that weight whatever font-weight
// it asks for, and the browser never fakes a bold. Not preloaded: only the
// dashboards download it.
const InterRegular = localFont({
  src: [{ path: "./fonts/inter-latin-400-normal.woff2", weight: "100 900" }],
  variable: "--InterRegular",
  display: "swap",
  preload: false,
});

const InterMedium = localFont({
  src: [{ path: "./fonts/inter-latin-500-normal.woff2", weight: "100 900" }],
  variable: "--InterMedium",
  display: "swap",
  preload: false,
});

const InterSemiBold = localFont({
  src: [{ path: "./fonts/inter-latin-600-normal.woff2", weight: "100 900" }],
  variable: "--InterSemiBold",
  display: "swap",
  preload: false,
});

const InterExtraBold = localFont({
  src: [{ path: "./fonts/inter-latin-800-normal.woff2", weight: "100 900" }],
  variable: "--InterExtraBold",
  display: "swap",
  preload: false,
});

// Inter as one family with its weights, as Nier's site sets it, for the
// booking page in Classic (src/designs/nier). Not preloaded: only that
// page uses it.
const Inter = localFont({
  variable: "--inter",
  display: "swap",
  preload: false,
  // Written out: font options must be literals.
  src: [
    {
      path: "./fonts/inter-latin-300-normal.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/inter-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/inter-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/inter-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/inter-latin-800-normal.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "./fonts/inter-latin-900-normal.woff2",
      weight: "900",
      style: "normal",
    },
  ],
});

// Plus Jakarta Sans Bold as its own family, at the normal weight, so the
// Rosé booking page can swap it in for Sofia Sans Bold (the booking
// tool's labels name the bold family rather than a weight).
const PlusJakartaBold = localFont({
  src: "../../public/fonts/PlusJakartaSans-Bold.ttf",
  variable: "--PlusJakartaBold",
  display: "swap",
  preload: false,
});

// Every page depends on the address it's opened at (each demo is its own
// business), so nothing is cached between requests.
export const dynamic = "force-dynamic";

// The name is the operator's (Admin → Company Settings) and the tagline
// and description are the market's, so a demo's tab and link previews show
// the prospect's business in their city.
export async function generateMetadata(): Promise<Metadata> {
  const [brand, market, design] = await Promise.all([
    getBrand(),
    getMarket(),
    getDesign(),
  ]);
  const tagline = `Black Car Service in ${market.city}`;
  const description = market.copy.hero.subhead;
  return {
    title: {
      default: `${brand.name} | ${tagline}`,
      template: `%s | ${brand.name}`,
    },
    description,
    // The wheel from the logo, in this design's colors (public/icons).
    // public/favicon.ico (Classic's) answers browsers that ask for it.
    icons: {
      icon: [
        { url: `/icons/wheel-${design}.svg`, type: "image/svg+xml" },
        {
          url: `/icons/wheel-${design}-32.png`,
          sizes: "32x32",
          type: "image/png",
        },
      ],
      shortcut: `/icons/wheel-${design}.ico`,
      apple: {
        url: `/icons/wheel-${design}-apple.png`,
        sizes: "180x180",
        type: "image/png",
      },
    },
    // Demos are private previews: never in search results.
    robots: { index: false, follow: false },
    openGraph: {
      title: `${brand.name} | ${tagline}`,
      description,
      url: SITE.url,
      siteName: brand.name,
      type: "website",
      images: [
        {
          url: `${SITE.url}${SITE.ogImage}`,
          width: 1200,
          height: 630,
          alt: `${brand.name} — ${tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${brand.name} | ${tagline}`,
      description,
      images: [`${SITE.url}${SITE.ogImage}`],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Same settings the footer reads; its profile URLs feed `sameAs`/`hasMap`.
  // If the database can't be reached, the schema falls back to site config.
  const settings = await getCompanySettings().catch(() => ({}));
  const businessSchema = buildBusinessSchema(settings);
  const [market, brand, demoCtx, design] = await Promise.all([
    getMarket(),
    getBrand(),
    getDemoContext(),
    getDesign(),
  ]);
  // A demo address whose preview has ended (or never existed) shows only
  // the "preview ended" page.
  const ended =
    demoCtx.kind === "missing" ||
    (demoCtx.kind === "demo" && demoCtx.demo.status !== "live");
  const liveDemo = demoCtx.kind === "demo" && !ended ? demoCtx.demo : null;

  return (
    // data-design switches on the design's rules (src/designs).
    <html lang='en' data-design={design}>
      <head>
        <link rel='preconnect' href='https://plausible.io' />
        <link
          rel='preconnect'
          href='https://res.cloudinary.com'
          crossOrigin='anonymous'
        />

        {/* ── PWA ── */}
        <meta name='theme-color' content={SITE.themeColor} />
        <meta name='apple-mobile-web-app-capable' content='yes' />
        <meta
          name='apple-mobile-web-app-status-bar-style'
          content='black-translucent'
        />
        <meta name='apple-mobile-web-app-title' content={brand.name} />
        {/* Icons: generateMetadata above (the logo's wheel, per design). */}
      </head>
      <body
        className={`${CreatoDisplayExtraBold.variable} ${CreatoDisplayBold.variable} ${CreatoDisplayMedium.variable} ${CreatoDisplayRegular.variable} ${IBMPlex.variable} ${SofiaSansExtraCondensedBold.variable} ${SofiaSansRegular.variable} ${SofiaSansLight.variable} ${SofiaSansBold.variable} ${SofiaSansExtraCondensedExtraBold.variable} ${InstrumentSerif.variable} ${PlusJakarta.variable} ${PlusJakartaBold.variable} ${InterRegular.variable} ${InterMedium.variable} ${InterSemiBold.variable} ${InterExtraBold.variable} ${Inter.variable}`}
      >
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessSchema),
          }}
        />
        {ended ? (
          <DemoEnded
            business={demoCtx.kind === "demo" ? demoCtx.demo.business : null}
          />
        ) : (
          <PlausibleProvider
            domain={SITE.domain}
            trackLocalhost={false}
            enabled={!liveDemo}
          >
            <SessionProviderWrap>
              <MarketProvider market={market}>
                <BrandProvider brand={brand}>
                  <ToastsProvider />
                  <SmoothScroll>
                    <ScrollToTop />
                    {/* Rosé has no top bar: its nav floats over the hero. */}
                    {design !== "rose" && <TopBar />}
                    {children}
                    {design === "rose" ? <RoseFooter /> : <Footer />}
                  </SmoothScroll>
                  {liveDemo && <DemoBadge business={liveDemo.business} />}
                </BrandProvider>
              </MarketProvider>
            </SessionProviderWrap>
          </PlausibleProvider>
        )}
      </body>
    </html>
  );
}
