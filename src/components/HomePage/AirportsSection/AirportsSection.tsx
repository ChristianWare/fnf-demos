"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import Button from "@/components/shared/Button/Button";
import CornerArrow from "@/components/shared/icons/CornerArrow/CornerArrow";
import { useMarket } from "@/components/Providers/MarketProvider";
import { AIRPORT_FREE_WAIT_MINUTES } from "@/lib/booking/rules";
import { airportBookHref, airportPhoto, type Market } from "@/markets";
import styles from "./AirportsSection.module.css";

type Airport = {
  name: string;
  code: string;
  sub: string;
  href: string;
  image: string;
  alt: string;
};

/** The market's airports as cards: a photo, the code, the name and how
 *  far it is. Each opens the booking tool with that airport picked. */
function airportCards(market: Market): Airport[] {
  return market.airports.map((a, i) => ({
    name: a.name.replace(/ International Airport$| Airport$/, ""),
    code: a.code,
    sub: a.meta[1],
    href: airportBookHref(a),
    image: airportPhoto(market, i).src,
    alt: airportPhoto(market, i).alt,
  }));
}

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export default function AirportsSection() {
  const market = useMarket();
  const AIRPORTS = airportCards(market);
  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const outer = outerRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!outer || !stage || !track) return;

    const grid = window.matchMedia("(max-width: 768px)");
    const tablet = window.matchMedia("(max-width: 968px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;
    let distance = 0;
    let stickyTop = 0;

    const reset = () => {
      outer.style.height = "";
      stage.style.top = "";
      track.style.transform = "";
      cardRefs.current.forEach((c) => c && (c.style.transform = ""));
    };

    // Sizes only change on resize, so work them out separately.
    const layout = () => {
      if (grid.matches || reduced.matches) {
        reset();
        return;
      }
      const H = window.innerHeight;
      const stageH = stage.offsetHeight;
      // Pin the section so its bottom edge sits on the bottom of the screen
      // (or its top on the top, when it's shorter than the screen).
      stickyTop = Math.min(0, H - stageH);
      stage.style.top = `${stickyTop}px`;
      // One stretch of scrolling per card that slides in.
      distance = (AIRPORTS.length - 1) * Math.max(320, H * 0.5);
      outer.style.height = `${stageH + distance}px`;
    };

    const update = () => {
      frame = 0;
      if (grid.matches || reduced.matches) return;

      const cards = cardRefs.current;
      const first = cards[0];
      if (!first) return;

      const rect = outer.getBoundingClientRect();
      const p = clamp((stickyTop - rect.top) / distance);

      const steps = AIRPORTS.length - 1;
      const visible = tablet.matches ? 3 : 4;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const step = first.offsetWidth + gap;
      const photo = first.querySelector<HTMLElement>("[data-photo]");
      const drop = photo ? photo.offsetHeight : 0;

      // Track glides left the whole time...
      const shift = p * Math.max(0, AIRPORTS.length - visible) * step;
      track.style.transform = `translate3d(${-shift}px, 0, 0)`;

      // ...while each card drops down from the top, one after another.
      for (let i = 1; i < cards.length; i++) {
        const c = cards[i];
        if (!c) continue;
        const local = clamp(p * steps - (i - 1));
        c.style.transform = `translate3d(0, ${-(1 - local) * drop}px, 0)`;
      }
    };

    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      layout();
      request();
    };

    layout();
    update();

    // Fonts and images can change the stage height after first paint.
    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(onResize)
        : null;
    ro?.observe(stage);

    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", onResize);
    grid.addEventListener("change", onResize);
    tablet.addEventListener("change", onResize);
    reduced.addEventListener("change", onResize);
    return () => {
      cancelAnimationFrame(frame);
      ro?.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", onResize);
      grid.removeEventListener("change", onResize);
      tablet.removeEventListener("change", onResize);
      reduced.removeEventListener("change", onResize);
    };
  }, [AIRPORTS.length]);

  return (
    <section className={styles.section} aria-labelledby='airports-heading'>
      <div className={styles.outer} ref={outerRef}>
        <div className={styles.stage} ref={stageRef}>
          <LayoutWrapper paddingNone='paddingNone'>
            <div className={styles.layout}>
              <div className={styles.labelCol}>
                <span className={styles.tag}>Airports</span>
              </div>

              <div className={styles.header}>
                <h2 id='airports-heading' className={styles.heading}>
                  Every {market.city} Airport, Covered.
                </h2>
                <div className={styles.headerRight}>
                  <p className={styles.intro}>
                    We track every flight and move your pickup to match, so a
                    delay never costs you extra.
                  </p>
                  <div className={styles.headerBtn}>
                    <Button
                      href='/airports'
                      text='All airports'
                      btnType='underlinedBlack'
                      arrow
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.labels} aria-hidden='true'>
              <span className={styles.label}>#{AIRPORTS.length} airports</span>
              <span className={styles.label}>#Flight tracking</span>
              <span className={styles.label}>
                #{AIRPORT_FREE_WAIT_MINUTES} min free wait
              </span>
            </div>
          </LayoutWrapper>

          {/* ── Cards ── */}
          <div className={styles.row}>
            <ul className={styles.track} ref={trackRef}>
              {AIRPORTS.map((a, i) => (
                <li
                  key={a.code}
                  className={styles.card}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                >
                  <Link href={a.href} className={styles.cardLink}>
                    <span className={styles.photo} data-photo>
                      <Image
                        src={a.image}
                        alt={a.alt}
                        fill
                        sizes='(max-width: 480px) 100vw, (max-width: 768px) 50vw, (max-width: 968px) 34vw, 26vw'
                        className={styles.image}
                      />
                      <span className={styles.code}>{a.code}</span>
                      {/* <span className={styles.blurb}>{a.blurb}</span> */}
                    </span>

                    <span className={styles.info}>
                      <span className={styles.infoText}>
                        <span className={styles.name}>{a.name}</span>
                        <span className={styles.sub}>{a.sub}</span>
                      </span>
                      <span className={styles.round} aria-hidden='true'>
                        <CornerArrow className={styles.roundIcon} />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
