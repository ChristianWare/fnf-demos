// The layout for the account pages (/login, /register, /forgot-password,
// /reset-password, /set-password, /email-verification): the label, a
// two-line heading, the intro and the form on the left; a panel on the
// right with how it works, and a closing line under the steps. Classic
// dresses it like the booking page's intro; Rosé in its own look.

import type { ReactNode } from "react";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import { getDesign } from "@/lib/design";
import RosePill from "@/designs/rose/RosePill/RosePill";
import roseBook from "@/designs/rose/RoseBookPage/RoseBook.module.css";
import rose from "@/designs/rose/RoseAuth/RoseAuth.module.css";
import classic from "@/components/shared/ClassicTheme/ClassicTheme.module.css";
import styles from "./AuthPage.module.css";

export type AuthPanelStep = { title: string; copy: string };

export default async function AuthPage({
  eyebrow,
  heading,
  intro,
  panelTitle,
  steps,
  panelNote,
  children,
}: {
  eyebrow: string;
  /** Two lines, set with a <br />. */
  heading: ReactNode;
  intro: string;
  panelTitle: string;
  steps: AuthPanelStep[];
  panelNote?: ReactNode;
  /** The form. */
  children: ReactNode;
}) {
  // Rosé: the pill, the serif heading, the form in Rosé's colours and
  // corners (the booking tool's tokens), and the panel in wine.
  if ((await getDesign()) === "rose") {
    return (
      <section className={rose.section}>
        <div className={rose.grid}>
          <div className={rose.content}>
            <RosePill text={eyebrow} />
            <h1 className={rose.heading}>{heading}</h1>
            <p className={rose.intro}>{intro}</p>
            <div className={`${roseBook.tokens} ${rose.form}`}>{children}</div>
          </div>

          <aside className={rose.panel}>
            <p className={rose.panelTitle}>{panelTitle}</p>
            <ol className={rose.steps}>
              {steps.map((s, i) => (
                <li key={s.title} className={rose.step}>
                  <span className={rose.stepNum}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={rose.stepText}>
                    <span className={rose.stepTitle}>{s.title}</span>
                    <span className={rose.stepCopy}>{s.copy}</span>
                  </span>
                </li>
              ))}
            </ol>
            {panelNote ? <p className={rose.note}>{panelNote}</p> : null}
          </aside>
        </div>
      </section>
    );
  }

  // Classic: laid out like the booking page's intro. The label chip, the
  // heading and a grey intro beside the form; the panel as the booking
  // page's step cards (a navy rule on top, light grey). The form takes the
  // site's look through ClassicTheme's tokens.
  return (
    <section className={`${classic.tokens} ${styles.section}`}>
      <LayoutWrapper paddingNone='paddingNone'>
        <div className={styles.grid}>
          <div className={styles.content}>
            <span className={styles.tag}>{eyebrow}</span>
            {/* Two lines, set by the break; they never wrap. */}
            <h1 className={styles.heading}>{heading}</h1>
            <p className={styles.intro}>{intro}</p>
            <div className={styles.form}>{children}</div>
          </div>

          <aside className={styles.panel}>
            <p className={styles.panelTitle}>{panelTitle}</p>
            <ol className={styles.steps}>
              {steps.map((s, i) => (
                <li key={s.title} className={styles.step}>
                  <span className={styles.stepNum}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.stepTitle}>{s.title}</span>
                  <span className={styles.stepCopy}>{s.copy}</span>
                </li>
              ))}
            </ol>
            {panelNote ? <p className={styles.note}>{panelNote}</p> : null}
          </aside>
        </div>
      </LayoutWrapper>
    </section>
  );
}
