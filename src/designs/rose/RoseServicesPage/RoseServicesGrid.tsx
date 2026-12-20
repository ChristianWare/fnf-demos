import Image from "next/image";
import Link from "next/link";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import styles from "./RoseServicesPage.module.css";

export type RoseServiceCard = {
  slug: string;
  title: string;
  description: string;
  /** The first "What's included" chip, on the photo */
  badge: string;
  image: string;
  alt: string;
  position?: string;
};

/**
 * Every service as a photo card with a chip in the corner and a white box
 * along the bottom holding its name and one line. Three to a row (two at
 * 968px, one on phones); a short last row stays centred.
 */
export default function RoseServicesGrid({
  services,
}: {
  services: RoseServiceCard[];
}) {
  return (
    <section className={styles.grid} aria-label='Our services'>
      <LayoutWrapper>
        <ul className={styles.cards}>
          {services.map((s) => (
            <li key={s.slug} className={styles.item}>
              <Link href={`/services/${s.slug}`} className={styles.card}>
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes='(max-width: 568px) 100vw, (max-width: 968px) 50vw, 320px'
                  className={styles.cardImage}
                  style={
                    s.position ? { objectPosition: s.position } : undefined
                  }
                />
                {s.badge && <span className={styles.badge}>{s.badge}</span>}
                <span className={styles.box}>
                  <span className={styles.cardTitle}>{s.title}</span>
                  <span className={styles.cardText}>{s.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </LayoutWrapper>
    </section>
  );
}
