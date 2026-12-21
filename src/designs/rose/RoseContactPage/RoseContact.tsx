import Image from "next/image";
import Link from "next/link";
import RoseNav from "../RoseNav/RoseNav";
import RosePill from "../RosePill/RosePill";
import RoseContactForm from "./RoseContactForm";
import styles from "./RoseContact.module.css";

type IconName = "pin" | "phone" | "mail" | "clock";

const PATHS: Record<IconName, string[]> = {
  pin: [
    "M12 21s-6.5-5.7-6.5-11a6.5 6.5 0 0 1 13 0c0 5.3-6.5 11-6.5 11z",
    "M12 7.8a2.2 2.2 0 1 1 0 4.4a2.2 2.2 0 0 1 0-4.4z",
  ],
  phone: [
    "M6.6 3.5h2.6l1.4 4-1.9 1.3a10.5 10.5 0 0 0 6.5 6.5l1.3-1.9 4 1.4v2.6a2.1 2.1 0 0 1-2.2 2.1A16.5 16.5 0 0 1 4.5 5.7a2.1 2.1 0 0 1 2.1-2.2z",
  ],
  mail: [
    "M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z",
    "M3.5 7l8.5 6 8.5-6",
  ],
  clock: ["M12 3a9 9 0 1 1 0 18a9 9 0 0 1 0-18z", "M12 7.5V12l3 2"],
};

function Icon({ name }: { name: IconName }) {
  return (
    <svg viewBox='0 0 24 24' className={styles.cardIcon} aria-hidden='true'>
      {PATHS[name].map((d) => (
        <path key={d} d={d} vectorEffect='non-scaling-stroke' />
      ))}
    </svg>
  );
}

/**
 * The Rosé contact page top: the wine nav bar, the pill and heading, four
 * cards (office, phone, email, booking), then the form in a wine panel
 * beside a photo. Details come from Admin → Company Settings (getBrand).
 */
export default function RoseContact({
  address,
  phone,
  email,
  services,
}: {
  /** The office's street (if set) and city line. */
  address: string[];
  phone: { display: string; tel: string };
  email: string;
  /** For the form's "Service type". */
  services: string[];
}) {
  const cards: {
    icon: IconName;
    title: string;
    lines: string[];
    href?: string;
  }[] = [
    { icon: "pin", title: "Office", lines: address },
    {
      icon: "phone",
      title: "Dispatch",
      lines: [phone.display],
      href: `tel:${phone.tel}`,
    },
    { icon: "mail", title: "Email", lines: [email], href: `mailto:${email}` },
    {
      icon: "clock",
      title: "Book online",
      lines: ["Any hour, any day"],
      href: "/book",
    },
  ];

  return (
    <section className={styles.section} aria-labelledby='contact-heading'>
      <RoseNav solid />

      <div className={styles.inner}>
        <div className={styles.top}>
          <RosePill text='Contact' />
          <h1 id='contact-heading' className={styles.heading}>
            Need a ride? We&apos;re up.
          </h1>
        </div>

        <ul className={styles.cards}>
          {cards.map((c) => {
            const body = (
              <>
                <Icon name={c.icon} />
                <span className={styles.cardText}>
                  <span className={styles.cardTitle}>{c.title}</span>
                  {c.lines.map((l) => (
                    <span key={l} className={styles.cardLine}>
                      {l}
                    </span>
                  ))}
                </span>
              </>
            );
            return (
              <li key={c.title}>
                {c.href ? (
                  c.href.startsWith("/") ? (
                    <Link href={c.href} className={styles.card}>
                      {body}
                    </Link>
                  ) : (
                    <a href={c.href} className={styles.card}>
                      {body}
                    </a>
                  )
                ) : (
                  <div className={styles.card}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>

        <div className={styles.panel}>
          <div className={styles.photo}>
            <Image
              src='/images/other/pexels-charlotteblackcarservice-36498953.jpg'
              alt='A chauffeur in a suit beside his car, hand on the door'
              fill
              style={{ objectPosition: "82% 50%" }}
              sizes='(max-width: 968px) 100vw, 45vw'
              className={styles.photoImg}
            />
          </div>
          <RoseContactForm services={services} />
        </div>
      </div>
    </section>
  );
}
