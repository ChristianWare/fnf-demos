import Image from "next/image";
import Link from "next/link";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import type { Market } from "@/markets";
import RosePill from "../RosePill/RosePill";
import styles from "./RoseBlog.module.css";

type SamplePost = {
  date: string;
  category: string;
  title: string;
  image: string;
  alt: string;
};

// Sample cards for the design only: they don't open anything yet. Oldest
// first; the newest is the tallest card on a desktop and comes first on
// a phone.
const samplePosts = (market: Market): SamplePost[] => [
  {
    date: "Nov 18, 2026",
    category: "Weddings",
    title: "Planning wedding day rides, start to finish",
    image: "/img10.jpg",
    alt: "A bride and groom beside a black car",
  },
  {
    date: "Nov 25, 2026",
    category: "Nights out",
    title: `Five nights out in ${market.city} worth a driver`,
    image: "/img11.jpg",
    alt: "A rider laughing in the back of a car at night",
  },
  {
    date: "Dec 2, 2026",
    category: "Corporate",
    title: "Booking rides for a whole team",
    image: "/img8.jpg",
    alt: "A rider with a coffee in the back of a car",
  },
  {
    date: "Dec 9, 2026",
    category: "Airport",
    title: "How to time your airport pickup",
    image: "/img7.jpg",
    alt: "A traveler stepping out of a black car at the airport",
  },
];

function CalendarIcon() {
  return (
    <svg viewBox='0 0 24 24' className={styles.dateIcon} aria-hidden='true'>
      <path d='M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3 10h18M8 3v4M16 3v4' />
    </svg>
  );
}

/**
 * The Rosé home page's blog: the heading, then four post cards that step
 * up in height like a staircase, newest tallest. From 768px down they
 * become wide bars, newest first, each a little shorter than the one
 * above. The posts are samples for now and don't open anything.
 */
export default function RoseBlog({ market }: { market: Market }) {
  const posts = samplePosts(market);

  return (
    <section className={styles.section} aria-labelledby='rose-blog-heading'>
      <LayoutWrapper>
        <div className={styles.inner}>
          <div className={styles.header}>
            <RosePill text='Blog' />
            <h2 id='rose-blog-heading' className={styles.heading}>
              From the road.
            </h2>
            <p className={styles.intro}>
              Airport tips, event plans and city notes for riders in{" "}
              {market.city}.
            </p>
            <Link href='/blog' className={styles.all}>
              All posts
              <span className={styles.allArrow} aria-hidden='true'>
                <svg viewBox='0 0 24 24'>
                  <path d='M5 12h13M13 6l6 6-6 6' />
                </svg>
              </span>
            </Link>
          </div>

          <ul className={styles.cards}>
            {posts.map((post) => (
              <li key={post.title} className={styles.item}>
                <article className={styles.card}>
                  <Image
                    src={post.image}
                    alt={post.alt}
                    fill
                    sizes='(max-width: 768px) 100vw, 25vw'
                    className={styles.image}
                  />
                  <span className={styles.shade} aria-hidden='true' />
                  <p className={styles.date}>
                    <CalendarIcon />
                    {post.date}
                  </p>
                  <div className={styles.text}>
                    <p className={styles.category}>
                      <svg
                        viewBox='0 0 24 24'
                        className={styles.chevron}
                        aria-hidden='true'
                      >
                        <path d='M9 6l6 6-6 6' />
                      </svg>
                      {post.category}
                    </p>
                    <h3 className={styles.title}>{post.title}</h3>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </LayoutWrapper>
    </section>
  );
}
