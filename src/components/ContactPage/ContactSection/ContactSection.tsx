import { getBrand } from "@/lib/brand";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import Instagram from "@/components/shared/icons/Instagram/Instagram";
import Facebook from "@/components/shared/icons/Facebook/Facebook";
import LinkedIn from "@/components/shared/icons/LinkedIn/LinkedIn";
import Twitter from "@/components/shared/icons/Twitter/Twitter";
import ContactPageForm from "./ContactPageForm";
import styles from "./ContactSection.module.css";

/**
 * Contact page top: heading, socials and details on the left, form on the
 * right. Contact details and social links come from Admin → Company
 * Settings (falling back to src/config/site.ts). The form emails the
 * office.
 */
export default async function ContactSection() {
  const brand = await getBrand();
  const phone = brand.phone.display;
  const phoneTel = brand.phone.tel;
  const emails = [brand.email];

  // Only the networks that are filled in.
  const ICONS = {
    twitter: Twitter,
    instagram: Instagram,
    linkedin: LinkedIn,
    facebook: Facebook,
  } as const;
  const socials = brand.social.flatMap((x) =>
    x.key in ICONS ? [{ ...x, Icon: ICONS[x.key as keyof typeof ICONS] }] : [],
  );

  return (
    <section className={styles.section} aria-labelledby='contact-heading'>
      <LayoutWrapper paddingNone='paddingNone'>
        <div className={styles.grid}>
          {/* ── Left ── */}
          <div className={styles.left}>
            <div>
              <span className={styles.tag}>Contact</span>
              <h1 id='contact-heading' className={styles.heading}>
                Need a ride? We&apos;re up.
              </h1>
              <p className={styles.intro}>
                Questions about a booking, a corporate account or a group trip?
                Send a note and we&apos;ll get back to you soon. For a ride
                today, call dispatch.
              </p>

              {socials.length > 0 && (
                <ul className={styles.socials}>
                  {socials.map(({ label, href, Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target='_blank'
                        rel='noopener noreferrer'
                        aria-label={label}
                        className={styles.social}
                      >
                        <Icon className={styles.socialIcon} />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className={styles.details}>
              <div className={styles.detail}>
                <span className={styles.label}>Email:</span>
                {emails.map((e) => (
                  <a key={e} href={`mailto:${e}`} className={styles.value}>
                    {e}
                  </a>
                ))}
              </div>
              <div className={styles.detail}>
                <span className={styles.label}>Dispatch, 24/7:</span>
                <a href={`tel:${phoneTel}`} className={styles.value}>
                  {phone}
                </a>
              </div>
            </div>
          </div>

          {/* ── Right: form ── */}
          <ContactPageForm />
        </div>
      </LayoutWrapper>
    </section>
  );
}
