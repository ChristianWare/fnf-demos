import Image from "next/image";
import Link from "next/link";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import { AIRPORT_FREE_WAIT_MINUTES } from "@/lib/booking/rules";
import type { Photo } from "@/markets";
import RosePill from "../RosePill/RosePill";
import type { BeliefPromise } from "./aboutContent";
import styles from "./RoseAboutBeliefs.module.css";

/**
 * The Rosé About beliefs (like the Silver State ones): a plum panel with
 * the heading, intro, two facts and a button beside a photo of the city,
 * then the three promises as cards along a ruler.
 */
export default function RoseAboutBeliefs({
  promises,
  photo,
}: {
  promises: BeliefPromise[];
  photo: Photo;
}) {
  const facts = [
    { label: "Promises", value: "Three, on every ride" },
    {
      label: "Free wait",
      value: `${AIRPORT_FREE_WAIT_MINUTES} min after landing`,
    },
  ];

  return (
    <section className={styles.section} aria-labelledby='about-beliefs-heading'>
      <LayoutWrapper>
        <div className={styles.panel}>
          <div className={styles.top}>
            <div className={styles.content}>
              <RosePill text='What we believe' tone='dark' />
              <h2 id='about-beliefs-heading' className={styles.heading}>
                Three promises we keep
              </h2>
              <p className={styles.intro}>
                These aren&apos;t slogans on a wall. They&apos;re how we decide
                what to do when a flight is three hours late or a wedding runs
                long.
              </p>
              <dl className={styles.facts}>
                {facts.map((f) => (
                  <div key={f.label} className={styles.fact}>
                    <dt className={styles.factLabel}>{f.label}</dt>
                    <dd className={styles.factValue}>{f.value}</dd>
                  </div>
                ))}
              </dl>
              <Link href='/book' className={styles.button}>
                Book your ride
              </Link>
            </div>
            <div className={styles.photo}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes='(max-width: 1068px) 100vw, 40vw'
                className={styles.img}
              />
            </div>
          </div>

          {/* A ruler with a tick over each card, like a schedule */}
          <ol className={styles.promises}>
            {promises.map((p, i) => (
              <li key={p.title} className={styles.promise}>
                <span className={styles.tick}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className={styles.card}>
                  <span className={styles.when}>{p.when}</span>
                  <h3 className={styles.title}>{p.title}</h3>
                  <p className={styles.copy}>{p.copy}</p>
                  <p className={styles.practice}>
                    <span className={styles.practiceLabel}>In practice</span>
                    {p.practice}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </LayoutWrapper>
    </section>
  );
}
