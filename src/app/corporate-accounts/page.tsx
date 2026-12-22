import type { Metadata } from "next";
import Image from "next/image";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import PageHero from "@/components/shared/PageHero/PageHero";
import FaqSection from "@/components/HomePage/FaqSection/FaqSection";
import RoseFaq from "@/designs/rose/RoseFaq/RoseFaq";
import CorporateInquiryForm from "@/components/shared/SimpleForms/CorporateInquiryForm";
import {
  SectionHead,
  faqItems,
  faqSchema,
} from "@/components/LocalPages/parts";
import styles from "@/components/LocalPages/LocalPages.module.css";
import { getMarket } from "@/lib/market";
import { getBrand } from "@/lib/brand";
import { getDesign } from "@/lib/design";

export async function generateMetadata(): Promise<Metadata> {
  const [brand, market] = await Promise.all([getBrand(), getMarket()]);
  return {
    title: `Corporate Accounts | Business Car Service in ${market.city}`,
    description: `A corporate account with ${brand.name}: one monthly invoice, a booking portal for your team, guest rides and spend reports by department.`,
    alternates: { canonical: "/corporate-accounts" },
  };
}

export default async function Page() {
  const [market, brand, design] = await Promise.all([
    getMarket(),
    getBrand(),
    getDesign(),
  ]);
  const rose = design === "rose";
  const p = market.copy.pages;

  // What the corporate portal (/corporate) and invoicing actually do
  const benefits = [
    {
      title: "One monthly invoice",
      body: "Every ride goes on your account and lands on one invoice, listed ride by ride, with a receipt for each.",
    },
    {
      title: "A booking portal",
      body: "Book rides for anyone on your team, or for a guest, from your company's own portal.",
    },
    {
      title: "Guest rides",
      body: "Book a car for a client, a candidate or a speaker, and it goes on your invoice, not their card.",
    },
    {
      title: "Your team, your roster",
      body: "Keep a roster of the people you book for. Add them as they join, deactivate them when they leave, and keep a monthly spending limit if you want one.",
    },
    {
      title: "Spend reports",
      body: "See what you spend by month, by department, by type of ride and by employee.",
    },
    {
      title: "Convention weeks",
      body: `Shuttles between your hotels and ${p.conventionCenter}, planned around the show schedule.`,
    },
  ];

  const steps = [
    {
      title: "Request an account",
      body: "Tell us who books, about how often, and who gets the invoice.",
    },
    {
      title: "We set it up",
      body: "We review your request and send your portal invitation by email.",
    },
    {
      title: "Book rides",
      body: "From the portal, for your employees or your guests.",
    },
    {
      title: "One invoice",
      body: "Every ride on one monthly invoice, ride by ride.",
    },
  ];

  const faqs = [
    {
      q: "What happens after I send the form?",
      a: "We review your request and follow up by email. Once your account is approved, you get an invitation to the corporate portal, where you add your team and book rides.",
    },
    {
      q: "Can a guest be billed to our account?",
      a: "Yes. Book the ride for your guest and it goes on your invoice.",
    },
    {
      q: "Do you send receipts?",
      a: "Every ride has a receipt, and the monthly invoice lists them all.",
    },
    {
      q: "Can we limit what the team spends?",
      a: "Yes. We can put a monthly spending limit on the account, and the reports show spend by department and by employee.",
    },
    {
      q: `Can you handle ${p.bigWeek}?`,
      a: `Yes, with enough notice. Book cars for ${p.bigWeek} as early as you can.`,
    },
  ];

  return (
    <main>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }}
      />

      <PageHero
        id='corporate-heading'
        tag='Corporate accounts'
        heading='One account for every ride your company books'
        intro={`${p.corporateIntro} A corporate account keeps your team, your clients and your invoices in one place.`}
      />

      <section className={styles.section} aria-labelledby='benefits-heading'>
        <LayoutWrapper paddingNone='paddingNone'>
          <SectionHead
            id='benefits-heading'
            tag='What you get'
            heading='Less paperwork, the same ride every time'
            intro='Early, quiet and spotless for your team and your guests, with the receipts and the invoice taken care of.'
          />
          <ul className={styles.grid}>
            {benefits.map((b, i) => (
              <li key={b.title}>
                <article className={`${styles.card} ${styles.plain}`}>
                  <span className={styles.num}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className={styles.cardTitle}>{b.title}</h3>
                  <p className={styles.cardCopy}>{b.body}</p>
                </article>
              </li>
            ))}
          </ul>
        </LayoutWrapper>
      </section>

      <section className={styles.section} aria-label='A chauffeur at work'>
        <LayoutWrapper paddingNone='paddingNone'>
          <div className={styles.photo}>
            <Image
              src='/images/other/aboutHero.jpg'
              alt='A passenger stepping out of a black SUV'
              fill
              sizes='100vw'
              className={styles.photoImg}
            />
          </div>
        </LayoutWrapper>
      </section>

      <section
        className={`${styles.section} ${styles.alt}`}
        aria-labelledby='corp-steps-heading'
      >
        <LayoutWrapper paddingNone='paddingNone'>
          <SectionHead
            id='corp-steps-heading'
            tag='How it works'
            heading='From the form to the first ride'
          />
          <ol className={styles.steps}>
            {steps.map((s, i) => (
              <li key={s.title} className={styles.step}>
                <span className={styles.stepNum}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className={styles.cardTitle}>{s.title}</h3>
                <p className={styles.cardCopy}>{s.body}</p>
              </li>
            ))}
          </ol>
        </LayoutWrapper>
      </section>

      <section
        id='request'
        className={styles.section}
        aria-labelledby='request-heading'
      >
        <LayoutWrapper paddingNone='paddingNone'>
          <div className={styles.formGrid}>
            <div className={styles.formText}>
              <span className={styles.tag}>Request an account</span>
              <h2
                id='request-heading'
                className={`${styles.heading} h3`}
                style={{ marginTop: "2.4rem" }}
              >
                Tell us how your team travels
              </h2>
              <p className={styles.intro}>
                Event planners, executive assistants, sales teams and any
                company that flies people into {market.city}. We&apos;ll follow
                up by email.
              </p>
              <ul className={styles.contactList}>
                <li>
                  <span className={styles.statLabel}>Call</span>
                  <a
                    href={`tel:${brand.phone.tel}`}
                    className={styles.contactLink}
                  >
                    {brand.phone.display}
                  </a>
                </li>
                <li>
                  <span className={styles.statLabel}>Email</span>
                  <a
                    href={`mailto:${brand.email}`}
                    className={styles.contactLink}
                  >
                    {brand.email}
                  </a>
                </li>
              </ul>
            </div>
            <div className={styles.formBox}>
              <CorporateInquiryForm />
            </div>
          </div>
        </LayoutWrapper>
      </section>

      {rose ? (
        <RoseFaq
          items={faqItems(faqs)}
          heading='Questions about corporate accounts'
        />
      ) : (
        <FaqSection
          items={faqItems(faqs)}
          heading='Questions about corporate accounts'
        />
      )}
    </main>
  );
}
