import Image from "next/image";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import RosePill from "../RosePill/RosePill";
import styles from "./RoseAboutPage.module.css";

/** The same team as the Classic About page. The operator's own names and
 *  photos replace the placeholders. */
const TEAM = [
  { role: "Owner & chauffeur", photo: "/people/DO.jpg" },
  { role: "Lead chauffeur", photo: "/people/MR.jpg" },
  { role: "Airport specialist", photo: "/people/EV.jpg" },
  { role: "Senior chauffeur", photo: "/people/JW.jpg" },
];

/**
 * The Rosé About chauffeurs: the pill, a centered heading, and a card per
 * chauffeur with an arched photo over a cream name card. It scrolls up
 * over the gallery.
 */
export default function RoseAboutDrivers({ brandName }: { brandName: string }) {
  return (
    <section className={styles.drivers} aria-labelledby='about-drivers-heading'>
      <LayoutWrapper>
        <div className={styles.driversTop}>
          <RosePill text='Chauffeurs' />
          <h2 id='about-drivers-heading' className={styles.driversHeading}>
            Meet the chauffeurs behind every ride
          </h2>
          <p className={styles.driversIntro}>
            Every {brandName} chauffeur is licensed, background-checked and
            trained on our routes before they drive alone.
          </p>
        </div>

        <ul className={styles.driversGrid}>
          {TEAM.map((c) => (
            <li key={c.role} className={styles.driver}>
              <div className={styles.driverPhoto}>
                <Image
                  src={c.photo}
                  alt={c.role}
                  fill
                  sizes='(max-width: 568px) 100vw, (max-width: 968px) 50vw, 25vw'
                  className={styles.driverImage}
                />
              </div>
              <div className={styles.driverCard}>
                <h3 className={styles.driverName}>[Chauffeur name]</h3>
                <p className={styles.driverRole}>{c.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </LayoutWrapper>
    </section>
  );
}
