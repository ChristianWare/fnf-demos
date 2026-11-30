import Image from "next/image";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import Button from "@/components/shared/Button/Button";
import styles from "./Chauffeurs.module.css";

type Chauffeur = {
  /** The job on the team. The operator's own names and photos replace the
   *  placeholders. */
  role: string;
  /** Stock portrait in /public/people. */
  photo: string;
};

const TEAM: Chauffeur[] = [
  { role: "Owner & chauffeur", photo: "/people/DO.jpg" },
  { role: "Lead chauffeur", photo: "/people/MR.jpg" },
  { role: "Airport specialist", photo: "/people/EV.jpg" },
  { role: "Senior chauffeur", photo: "/people/JW.jpg" },
  { role: "Sprinter & group trips", photo: "/people/TB.jpg" },
  { role: "Overnight shift lead", photo: "/people/OH.jpg" },
];

export default function Chauffeurs({ brandName }: { brandName: string }) {
  return (
    <section className={styles.section} aria-labelledby='chauffeurs-heading'>
      <LayoutWrapper paddingNone='paddingNone'>
        {/* ── Heading row ── */}
        <div className={styles.layout}>
          <div className={styles.labelCol}>
            <span className={styles.tag}>Chauffeurs</span>
          </div>

          <div className={styles.header}>
            <h2 id='chauffeurs-heading' className={styles.heading}>
              Chauffeurs, not drivers.
            </h2>
            <div className={styles.headerRight}>
              <p className={styles.intro}>
                Every {brandName} chauffeur is licensed, background-checked and
                trained on our routes before they drive alone.
              </p>
              <div className={styles.headerBtn}>
                <Button
                  href='/book'
                  text='Book a ride'
                  btnType='underlinedBlack'
                  arrow
                />
              </div>
            </div>
          </div>
        </div>

        {/* ── Team grid ── */}
        <ul className={styles.grid}>
          {TEAM.map((c, i) => (
            <li key={c.role} className={styles.card}>
              <div className={styles.photo}>
                <Image
                  src={c.photo}
                  alt={c.role}
                  fill
                  sizes='(max-width: 568px) 100vw, (max-width: 968px) 50vw, 26vw'
                  className={styles.image}
                />
              </div>

              <div className={styles.info}>
                <div className={styles.infoText}>
                  <h3 className={styles.name}>[Chauffeur name]</h3>
                  <p className={styles.role}>{c.role}</p>
                </div>
                <span className={styles.years} aria-hidden='true'>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </LayoutWrapper>
    </section>
  );
}
