"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useBrand } from "@/components/Providers/BrandProvider";
import styles from "./RoseNav.module.css";

const LINKS = [
  { text: "Home", href: "/" },
  { text: "Services", href: "/services" },
  { text: "Fleet", href: "/fleet" },
  { text: "Airports", href: "/airports" },
  { text: "About", href: "/about" },
  { text: "Contact", href: "/contact" },
];

/**
 * The Rosé nav: a dark pill floating at the top of the screen, with the
 * menu button, the operator's name or logo, and "Book now". It slides away
 * while the page scrolls down and comes back as soon as it scrolls up.
 */
export default function RoseNav() {
  const brand = useBrand();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Hide on the way down, show on the way up (and always near the top).
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < 80) setHidden(false);
        else if (Math.abs(y - last) > 4) setHidden(y > last);
        last = y;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // The menu closes on Escape and on a click anywhere else.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onClick);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className={`${styles.wrap} ${hidden && !open ? styles.hidden : ""}`}
    >
      <nav className={styles.pill} aria-label='Main'>
        <button
          type='button'
          className={styles.menuBtn}
          aria-expanded={open}
          aria-controls='rose-menu'
          aria-label={open ? "Close the menu" : "Open the menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span className={`${styles.bars} ${open ? styles.barsOpen : ""}`}>
            <span />
            <span />
          </span>
        </button>

        <Link href='/' className={styles.brand} onClick={() => setOpen(false)}>
          {brand.logoUrl && (
            <span className={styles.logoTile}>
              {/* Uploaded logos can live on any host. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={brand.logoUrl} alt='' className={styles.logoImg} />
            </span>
          )}
          <span className={styles.brandName}>{brand.name}</span>
        </Link>

        <Link href='/book' className={styles.cta}>
          Book now
        </Link>
      </nav>

      <div
        id='rose-menu'
        className={`${styles.menu} ${open ? styles.menuOpen : ""}`}
        hidden={!open}
      >
        <ul className={styles.links}>
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={styles.link}
                onClick={() => setOpen(false)}
              >
                {l.text}
              </Link>
            </li>
          ))}
        </ul>
        <div className={styles.menuFoot}>
          <a href={`tel:${brand.phone.tel}`} className={styles.phone}>
            {brand.phone.display}
          </a>
          <Link
            href='/book'
            className={styles.menuCta}
            onClick={() => setOpen(false)}
          >
            Book now
          </Link>
        </div>
      </div>
    </div>
  );
}
