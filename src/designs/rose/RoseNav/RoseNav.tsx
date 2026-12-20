"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useLenis } from "lenis/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useBrand } from "@/components/Providers/BrandProvider";
import Tire from "@/components/shared/icons/Tire/Tire";
import { SITE } from "@/config/site";
import {
  ADMIN_NAV_GROUPS,
  isAdminNavActive,
} from "@/components/admin/AdminSideNav/adminNav";
import styles from "./RoseNav.module.css";

type AppRole = "USER" | "ADMIN" | "DRIVER" | "CORPORATE";

/** The bar's links (hidden at 1268px and below). */
const PRIMARY_LINKS = [
  { text: "Home", href: "/" },
  { text: "Services", href: "/services" },
  { text: "Fleet", href: "/fleet" },
  { text: "Airports", href: "/airports" },
  { text: "About Us", href: "/about" },
  { text: "Contact", href: "/contact" },
];

/** The slide-out menu: every public page. */
const MENU_LINKS = [
  { text: "Home", href: "/" },
  { text: "About", href: "/about" },
  { text: "Services", href: "/services" },
  { text: "Fleet", href: "/fleet" },
  { text: "Airports", href: "/airports" },
  { text: "Locations", href: "/locations" },
  { text: "Corporate", href: "/corporate-accounts" },
  { text: "Blog", href: "/blog" },
  { text: "Contact", href: "/contact" },
  // Partner landing pages from config; none by default.
  ...SITE.nav.partners.map((p) => ({ text: p.text, href: p.href })),
];

/** Short marks for the social links in the menu. */
const SOCIAL_SHORT: Record<string, string> = {
  instagram: "IG",
  facebook: "f",
  linkedin: "in",
  twitter: "X",
  tiktok: "TT",
  youtube: "YT",
  google: "G",
  yelp: "Y",
};

const noopSubscribe = () => () => {};

function dashboardFor(roles: AppRole[]): string {
  if (roles.includes("ADMIN")) return "/admin";
  if (roles.includes("DRIVER")) return "/driver-dashboard";
  if (roles.includes("CORPORATE")) return "/corporate";
  return "/dashboard";
}

function AccountIcon() {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true'>
      <circle cx='12' cy='8' r='4' />
      <path d='M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5' />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true'>
      <path d='M6 6l12 12M18 6L6 18' />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true'>
      <path d='M5 12h13M13 6l6 6-6 6' />
    </svg>
  );
}

/**
 * The Rosé nav, laid out like the Classic one: the name on the left, the
 * page links in the middle, then the account icon, "Book a ride" and a
 * "Menu" button that slides the full menu in from the right.
 *
 * It starts see-through over the hero. Scrolling down hides it; scrolling
 * back up brings it back as a dark wine bar, so the links are always one
 * flick away.
 *
 * `solid`: the wine bar from the start, for pages with a light top and no
 * hero to sit over (the contact page).
 */
export default function RoseNav({ solid = false }: { solid?: boolean }) {
  const pathname = usePathname() ?? "/";
  const { data: session, status } = useSession();
  const roles = ((session?.user as { roles?: AppRole[] } | undefined)?.roles ??
    []) as AppRole[];
  const brand = useBrand();
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // True only in the browser, so the portal never renders on the server.
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);
  const accountHref = session ? dashboardFor(roles) : "/login";
  const socials = brand.social.map((s) => ({
    ...s,
    short: SOCIAL_SHORT[s.key] ?? s.label[0],
  }));
  const close = () => setOpen(false);
  // On admin pages the menu lists the admin's sections first (at 1068px
  // and below they stand in for the admin side nav).
  const inAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

  // Hide on the way down, show on the way up (and always near the top).
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 80);
        if (y < 80) setHidden(false);
        else if (Math.abs(y - last) > 4) setHidden(y > last);
        last = y;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // While the menu is open: the page can't scroll, and Escape closes it.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis]);

  return (
    <header
      className={`${styles.header} ${scrolled || solid ? styles.solid : ""} ${
        hidden && !open ? styles.hidden : ""
      }`}
    >
      <nav className={styles.nav} aria-label='Main'>
        <Link href='/' className={styles.brand} onClick={close}>
          {brand.logoUrl ? (
            <span className={styles.logoTile}>
              {/* Uploaded logos can live on any host. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={brand.logoUrl} alt='' className={styles.logoImg} />
            </span>
          ) : (
            <span className={styles.mark} aria-hidden='true'>
              <Tire className={styles.tire} />
            </span>
          )}
          <span className={styles.brandName}>{brand.name}</span>
        </Link>

        <ul className={styles.links}>
          {PRIMARY_LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`${styles.link} ${isActive(l.href) ? styles.active : ""}`}
                aria-current={isActive(l.href) ? "page" : undefined}
              >
                {l.text}
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <Link
            href={accountHref}
            className={styles.iconBtn}
            aria-label={session ? "Your dashboard" : "Log in"}
          >
            <AccountIcon />
          </Link>
          <Link href='/book' className={styles.book}>
            Book a ride
          </Link>
          <button
            type='button'
            className={styles.menuBtn}
            aria-expanded={open}
            aria-controls='rose-menu'
            onClick={() => setOpen(true)}
          >
            <span className={styles.burger} aria-hidden='true'>
              <span />
              <span />
            </span>
            Menu
          </button>
        </div>
      </nav>

      {/* The slide-out menu, rendered into <body> so it sits above
          everything, even the hero that the page scrolls over. */}
      {mounted &&
        createPortal(
          <>
            <div
              className={`${styles.backdrop} ${open ? styles.backdropOpen : ""}`}
              onClick={close}
              aria-hidden='true'
            />
            <aside
              id='rose-menu'
              className={`${styles.panel} ${open ? styles.panelOpen : ""}`}
              aria-label='Site menu'
              aria-hidden={!open}
              inert={!open}
              data-lenis-prevent
            >
              <div className={styles.panelTop}>
                <Link
                  href={accountHref}
                  className={styles.panelIcon}
                  aria-label={session ? "Your dashboard" : "Log in"}
                  onClick={close}
                >
                  <AccountIcon />
                </Link>
                <Link href='/book' className={styles.panelBook} onClick={close}>
                  Book a ride
                </Link>
                <button
                  type='button'
                  className={styles.panelClose}
                  onClick={close}
                >
                  <span className={styles.closeIcon}>
                    <CloseIcon />
                  </span>
                  Menu
                </button>
              </div>

              {inAdmin && (
                <nav className={styles.adminMenu} aria-label='Admin'>
                  {ADMIN_NAV_GROUPS.map((g) => (
                    <div key={g.label} className={styles.adminGroup}>
                      <p className={styles.adminLabel}>{g.label}</p>
                      <ul className={styles.adminLinks}>
                        {g.items.map((i) => {
                          const on = isAdminNavActive(pathname, i.href);
                          return (
                            <li key={i.href}>
                              <Link
                                href={i.href}
                                className={`${styles.adminLink} ${on ? styles.adminLinkOn : ""}`}
                                aria-current={on ? "page" : undefined}
                                onClick={close}
                              >
                                {i.title}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </nav>
              )}

              <ul className={styles.menuList}>
                {MENU_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className={`${styles.menuLink} ${
                        isActive(l.href) ? styles.menuLinkActive : ""
                      }`}
                      aria-current={isActive(l.href) ? "page" : undefined}
                      onClick={close}
                    >
                      {l.text}
                    </Link>
                  </li>
                ))}
              </ul>

              <Link
                href='/corporate-accounts'
                className={styles.panelCta}
                onClick={close}
              >
                Corporate accounts
                <span className={styles.panelCtaArrow} aria-hidden='true'>
                  <ArrowIcon />
                </span>
              </Link>

              <div className={styles.account}>
                {status === "loading" ? null : session ? (
                  <>
                    <Link
                      href={dashboardFor(roles)}
                      className={styles.accountLink}
                      onClick={close}
                    >
                      Dashboard
                    </Link>
                    <button
                      type='button'
                      className={styles.accountLink}
                      onClick={() => signOut({ callbackUrl: "/" })}
                    >
                      Log out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href='/login'
                      className={styles.accountLink}
                      onClick={close}
                    >
                      Log in
                    </Link>
                    <Link
                      href='/register'
                      className={styles.accountLink}
                      onClick={close}
                    >
                      Create account
                    </Link>
                  </>
                )}
              </div>

              <div className={styles.panelFooter}>
                <div className={styles.contactGroup}>
                  <span className={styles.contactLabel}>Email</span>
                  <a
                    href={`mailto:${brand.email}`}
                    className={styles.contactValue}
                  >
                    {brand.email}
                  </a>
                </div>
                <div className={styles.contactGroup}>
                  <span className={styles.contactLabel}>Dispatch 24/7</span>
                  <a
                    href={`tel:${brand.phone.tel}`}
                    className={styles.contactValue}
                  >
                    {brand.phone.display}
                  </a>
                </div>
                {socials.length > 0 && (
                  <ul className={styles.socials}>
                    {socials.map((s) => (
                      <li key={s.key}>
                        <a
                          href={s.href}
                          target='_blank'
                          rel='noopener noreferrer'
                          className={styles.social}
                          aria-label={s.label}
                        >
                          {s.short}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </aside>
          </>,
          document.body,
        )}
    </header>
  );
}
