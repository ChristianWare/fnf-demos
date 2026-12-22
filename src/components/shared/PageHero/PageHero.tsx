import Nav from "@/components/shared/Nav/Nav";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import RoseNav from "@/designs/rose/RoseNav/RoseNav";
import RosePill from "@/designs/rose/RosePill/RosePill";
import { getDesign } from "@/lib/design";
import styles from "./PageHero.module.css";

/**
 * The plain hero at the top of the blog, locations, routes and corporate
 * accounts pages: a label, a big heading and a short intro, with the nav
 * on top. Classic: white, heading left and intro bottom-right, like the
 * services page. Rosé: cream and centered, with the flower pill.
 */
export default async function PageHero({
  tag,
  heading,
  intro,
  id,
  children,
}: {
  tag: string;
  heading: string;
  intro: string;
  /** The heading's id, for the section's aria-labelledby. */
  id: string;
  /** Anything under the intro (the blog's search). */
  children?: React.ReactNode;
}) {
  const rose = (await getDesign()) === "rose";

  if (rose)
    return (
      <section className={styles.rose} aria-labelledby={id}>
        <RoseNav solid />
        <div className={styles.roseInner}>
          <RosePill text={tag} />
          <h1 id={id} className={styles.roseHeading}>
            {heading}
          </h1>
          <p className={styles.roseIntro}>{intro}</p>
          {children}
        </div>
      </section>
    );

  return (
    <section className={styles.section} aria-labelledby={id}>
      {/* Light hero, so the nav uses dark text */}
      <Nav variant='dark' />
      <LayoutWrapper paddingNone='paddingNone'>
        <div className={styles.content}>
          <span className={styles.tag}>{tag}</span>
          <div className={styles.row}>
            <h1 id={id} className={styles.heading}>
              {heading}
            </h1>
            <p className={styles.intro}>{intro}</p>
          </div>
          {children}
        </div>
      </LayoutWrapper>
    </section>
  );
}
