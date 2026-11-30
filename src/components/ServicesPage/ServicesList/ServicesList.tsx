import Image from "next/image";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import Button from "@/components/shared/Button/Button";
import styles from "./ServicesList.module.css";

export type ServiceRow = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  alt: string;
  /** Where the photo is cropped from, if not the center. */
  position?: string;
};

/** Every service (servicesFor(market)), one row each, with its included
 *  tags and photo from its page (serviceDetailsFor(market)). */
export default function ServicesList({
  services: SERVICES,
}: {
  services: ServiceRow[];
}) {
  return (
    <section className={styles.section} aria-label='Our services'>
      <LayoutWrapper paddingNone='paddingNone'>
        <ul className={styles.list}>
          {SERVICES.map((s) => (
            <li key={s.slug} className={styles.row}>
              {/* Flat children so each screen size can rearrange them
                  with grid areas (see the CSS). */}
              <h2 className={`${styles.title} h5`}>{s.title}</h2>

              <p className={styles.description}>{s.description}</p>

              <ul className={styles.tags}>
                {s.tags.map((t) => (
                  <li key={t} className={styles.tagChip}>
                    # {t}
                  </li>
                ))}
                <div className={styles.link}>
                  <Button
                    href={`/services/${s.slug}`}
                    text='Explore service'
                    btnType='mainBlack'
                    arrow
                  />
                </div>
              </ul>

              <div className={styles.imageWrap}>
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes='(max-width: 768px) 100vw, (max-width: 968px) 50vw, 345px'
                  className={styles.image}
                  style={
                    s.position ? { objectPosition: s.position } : undefined
                  }
                />
              </div>
            </li>
          ))}
        </ul>
      </LayoutWrapper>
    </section>
  );
}
