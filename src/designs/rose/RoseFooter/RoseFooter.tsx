import Link from "next/link";
import { getCompanySettings } from "../../../../actions/admin/companySettings";
import { getBrand, officeCity, officeStreet } from "@/lib/brand";
import { getMarket } from "@/lib/market";
import Instagram from "@/components/shared/icons/Instagram/Instagram";
import Facebook from "@/components/shared/icons/Facebook/Facebook";
import LinkedIn from "@/components/shared/icons/LinkedIn/LinkedIn";
import Twitter from "@/components/shared/icons/Twitter/Twitter";
import TikTok from "@/components/shared/icons/TikTok/TikTok";
import YouTube from "@/components/shared/icons/YouTube/YouTube";
import Yelp from "@/components/shared/icons/Yelp/Yelp";
import RoseWordmark from "./RoseWordmark";
import styles from "./RoseFooter.module.css";

const COLUMNS = [
  {
    title: "Pages",
    links: [
      { text: "Home", href: "/" },
      { text: "Services", href: "/services" },
      { text: "Fleet", href: "/fleet" },
      { text: "Airports", href: "/airports" },
      { text: "About", href: "/about" },
      { text: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Company",
    links: [
      { text: "Locations", href: "/locations" },
      { text: "Routes", href: "/routes" },
      { text: "Corporate accounts", href: "/corporate-accounts" },
      { text: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Account",
    links: [
      { text: "Book a ride", href: "/book" },
      { text: "Log in", href: "/login" },
      { text: "Create account", href: "/register" },
    ],
  },
];

const ICONS = {
  instagram: Instagram,
  facebook: Facebook,
  linkedin: LinkedIn,
  twitter: Twitter,
  tiktok: TikTok,
  youtube: YouTube,
  yelp: Yelp,
} as const;

/**
 * The Rosé footer, on every page of a Rosé site: the operator's name and
 * how to reach them on the left, the link columns on the right, then the
 * legal line and social links, and the operator's name across the bottom
 * in the big serif. The same details as the Classic footer, from Admin →
 * Company Settings.
 */
export default async function RoseFooter() {
  const [s, brand, market] = await Promise.all([
    getCompanySettings().catch(() => null),
    getBrand(),
    getMarket(),
  ]);
  const year = new Date().getFullYear();
  const street = officeStreet(s?.officeAddress);
  const city = officeCity(s?.officeCity, market);
  const socials = brand.social.flatMap((x) =>
    x.key in ICONS ? [{ ...x, Icon: ICONS[x.key as keyof typeof ICONS] }] : [],
  );

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <Link href='/' className={styles.brand}>
              {brand.logoUrl && (
                <span className={styles.logoTile}>
                  {/* Uploaded logos can live on any host. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={brand.logoUrl} alt='' className={styles.logo} />
                </span>
              )}
              <span className={styles.brandName}>{brand.name}</span>
            </Link>
            <p className={styles.tagline}>
              Black car service in {market.city}. Book online at any hour and
              see your price before you ride.
            </p>

            <p className={styles.label}>Dispatch, 24/7</p>
            <div className={styles.contact}>
              <a href={`tel:${brand.phone.tel}`} className={styles.pill}>
                {brand.phone.display}
              </a>
              <a href={`mailto:${brand.email}`} className={styles.pill}>
                {brand.email}
              </a>
            </div>
            <p className={styles.address}>
              {street && (
                <>
                  {street}
                  <br />
                </>
              )}
              {city}
            </p>
          </div>

          <div className={styles.cols}>
            {COLUMNS.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className={styles.colTitle}>{col.title}</p>
                <ul className={styles.list}>
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className={styles.link}>
                        {l.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.legal}>
            © {year} {brand.name}
            <span className={styles.sep} aria-hidden='true'>
              |
            </span>
            <Link href='/privacy'>Privacy</Link>
            <span className={styles.sep} aria-hidden='true'>
              |
            </span>
            <Link href='/terms'>Terms</Link>
          </p>
          {socials.length > 0 && (
            <ul className={styles.socials}>
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label={label}
                    className={styles.social}
                  >
                    <Icon className={styles.socialIcon} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <RoseWordmark text={brand.name} />
    </footer>
  );
}
