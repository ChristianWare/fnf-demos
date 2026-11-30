import Image from "next/image";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import Button from "@/components/shared/Button/Button";
import { andList, type Market } from "@/markets";
import styles from "./AreasWeServe.module.css";

type Shot = { src: string; h: number };

/** Two columns of photos with mixed heights: the market's area photos, or
 *  its city photo with car photos until it has some. */
function columns(market: Market): { left: Shot[]; right: Shot[] } {
  const photos = market.areaPhotos?.length
    ? market.areaPhotos
    : [
        market.images.hero.src,
        "/img7.jpg",
        "/img4.jpg",
        "/img9.jpg",
        "/img6.jpg",
        "/img10.jpg",
        "/img8.jpg",
        "/img11.jpg",
      ];
  const heights = [420, 220, 300, 260, 300, 420, 220, 260];
  const shots = heights.map((h, i) => ({ src: photos[i % photos.length], h }));
  return { left: shots.slice(0, 4), right: shots.slice(4) };
}

/** One endlessly scrolling column. The list is drawn twice so it loops. */
function Column({
  shots,
  direction,
}: {
  shots: Shot[];
  direction: "up" | "down";
}) {
  return (
    <div className={styles.column}>
      <div
        className={`${styles.track} ${direction === "up" ? styles.up : styles.down}`}
      >
        {[0, 1].map((copy) => (
          <div className={styles.set} key={copy}>
            {shots.map((s, i) => (
              <div
                key={`${s.src}-${i}`}
                className={styles.shot}
                style={{ height: `${s.h}px` }}
              >
                <Image
                  src={s.src}
                  alt=''
                  fill
                  sizes='(max-width: 568px) 50vw, (max-width: 968px) 45vw, 25vw'
                  className={styles.image}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AreasWeServe({ market }: { market: Market }) {
  const { left: LEFT, right: RIGHT } = columns(market);
  const CITIES = market.areas.slice(0, 8).map((a) => a.name);
  const trips = andList(market.copy.roadTrips.map((t) => t.name));
  return (
    <section className={styles.section} aria-labelledby='areas-heading'>
      <div className={styles.grid}>
        {/* ── Left: text ── */}
        <LayoutWrapper paddingNone='paddingNone'>
          <div className={styles.content}>
            <div className={styles.labelCol}>
              <span className={styles.tag}>Areas we serve</span>
            </div>

            <div className={styles.main}>
              <div>
                <h2 id='areas-heading' className={`${styles.heading} h3`}>
                  From {market.city} to anywhere in {market.state}
                </h2>
                <p className={styles.intro}>
                  Home base is {market.city}, but we pick up across{" "}
                  {market.region} every day, with day trips to {trips}.
                </p>

                <ul className={styles.cities}>
                  {CITIES.map((c, i) => (
                    <li key={c} className={styles.city}>
                      <span className={styles.cityNum}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {c}
                    </li>
                  ))}
                </ul>

                <div className={styles.btn}>
                  <Button
                    href='/locations'
                    text='See all locations'
                    btnType='underlinedWhite'
                    arrow
                  />
                </div>
              </div>

              <p className={`${styles.year} h2`}>{market.stateCode}©</p>
            </div>
          </div>
        </LayoutWrapper>

        {/* ── Right: two photo columns moving in opposite directions ── */}
        <div className={styles.gallery} aria-hidden='true'>
          <Column shots={LEFT} direction='down' />
          <Column shots={RIGHT} direction='up' />
        </div>
      </div>
    </section>
  );
}
