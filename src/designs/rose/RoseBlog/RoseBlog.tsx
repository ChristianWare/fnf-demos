import Image from "next/image";
import Link from "next/link";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import type { Market } from "@/markets";
import { getLocalPosts, postDate } from "@/lib/blogLocal";
import RosePill from "../RosePill/RosePill";
import styles from "./RoseBlog.module.css";

const FALLBACK_IMAGES = ["/img10.jpg", "/img11.jpg", "/img8.jpg", "/img7.jpg"];

function CalendarIcon() {
  return (
    <svg viewBox='0 0 24 24' className={styles.dateIcon} aria-hidden='true'>
      <path d='M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3 10h18M8 3v4M16 3v4' />
    </svg>
  );
}

/**
 * The Rosé home page's blog: the heading, then the latest posts (up to
 * four) as cards that step up in height like a staircase, newest tallest.
 * With three, they fill the last three columns. From 768px down they
 * become wide bars, newest first, each a little shorter than the one
 * above. Hidden when there are no posts.
 */
export default async function RoseBlog({ market }: { market: Market }) {
  // Oldest first, so the newest is the tallest card on the right
  const posts = (await getLocalPosts()).slice(0, 4).reverse();
  if (posts.length === 0) return null;

  return (
    <section className={styles.section} aria-labelledby='rose-blog-heading'>
      <LayoutWrapper>
        <div
          className={`${styles.inner} ${posts.length < 4 ? styles.three : ""}`}
        >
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
            {posts.map((post, i) => (
              <li key={post._id} className={styles.item}>
                <Link
                  href={`/blog/${post.slug.current}`}
                  className={styles.card}
                >
                  <Image
                    src={
                      post.coverImage?.src ??
                      FALLBACK_IMAGES[i % FALLBACK_IMAGES.length]
                    }
                    alt={post.coverImage?.alt ?? ""}
                    fill
                    sizes='(max-width: 768px) 100vw, 25vw'
                    className={styles.image}
                  />
                  <span className={styles.shade} aria-hidden='true' />
                  <p className={styles.date}>
                    <CalendarIcon />
                    {postDate(post.publishedAt, "short")}
                  </p>
                  <div className={styles.text}>
                    {post.tags?.[0] && (
                      <p className={styles.category}>
                        <svg
                          viewBox='0 0 24 24'
                          className={styles.chevron}
                          aria-hidden='true'
                        >
                          <path d='M9 6l6 6-6 6' />
                        </svg>
                        {post.tags[0].name}
                      </p>
                    )}
                    <h3 className={styles.title}>{post.title}</h3>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </LayoutWrapper>
    </section>
  );
}
