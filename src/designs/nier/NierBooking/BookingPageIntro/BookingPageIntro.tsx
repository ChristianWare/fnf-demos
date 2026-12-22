// /book (Classic), as Nier Transportation's booking page opens: a photo
// card with a dark wash, the company's name, the heading and a line on
// how booking works.

import LayoutWrapper from "@/components/shared/LayoutWrapper";
import styles from "./BookingPageIntro.module.css";
import Img1 from "../../../../../public/images/other/booking1.jpg";
import Image from "next/image";
import SectionHeading from "@/components/shared/SectionHeading/SectionHeading";

export default function BookingPageIntro({ business }: { business: string }) {
  return (
    <section className={styles.container}>
      <LayoutWrapper>
        <div className={styles.hero}>
          <Image
            src={Img1}
            alt={`Booking with ${business}`}
            fill
            priority
            className={styles.img}
          />
          <div className={styles.overlay} />
          <div className={styles.content}>
            <SectionHeading text={business} color='cream' dot />
            <h1 className={styles.heading}>Book your ride</h1>
            <p className={styles.copy}>
              Get an instant flat-rate quote for a sedan, SUV or Sprinter. A
              dispatcher confirms your ride and emails a secure payment link.
            </p>
          </div>
        </div>
      </LayoutWrapper>
    </section>
  );
}
