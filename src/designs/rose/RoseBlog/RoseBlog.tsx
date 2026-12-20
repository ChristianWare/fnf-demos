import Image from "next/image";
import Link from "next/link";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import { getAllPosts } from "@/lib/blog";
import RosePill from "../RosePill/RosePill";
import styles from "./RoseBlog.module.css";

// The same stand-in photos as the Classic blog section.
const FALLBACK_IMAGES = [
  "/images/blog/blog1.jpg",
  "/images/blog/blog2.jpg",
  "/images/blog/blog3.jpg",
];

/** Minutes to read, from the post's word count. */
const readMinutes = (content: string) =>
  Math.max(1, Math.round(content.split(/\s+/).filter(Boolean).length / 220));

/** The Rosé home page's blog: the latest three posts. Hidden when there
 *  are none. */
export default function RoseBlog() {
  const posts = getAllPosts().slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section className={styles.section} aria-labelledby='rose-blog-heading'>
      <LayoutWrapper>
        <div className={styles.inner}>
          <div className={styles.header}>
            <div>
              <RosePill text='Blog' />
              <h2 id='rose-blog-heading' className={styles.heading}>
                Tips and stories
                <br />
                from the road.
              </h2>
            </div>
            <Link href='/blog' className={styles.all}>
              See all posts
            </Link>
          </div>

          <ul className={styles.grid}>
            {posts.map((post, i) => (
              <li key={post._id}>
                <Link
                  href={`/blog/${post.slug.current}`}
                  className={styles.card}
                >
                  <span className={styles.photo}>
                    <Image
                      src={FALLBACK_IMAGES[i % FALLBACK_IMAGES.length]}
                      alt={post.coverImage?.alt ?? ""}
                      fill
                      sizes='(max-width: 568px) 100vw, (max-width: 968px) 50vw, 33vw'
                      className={styles.image}
                    />
                  </span>
                  <span className={styles.meta}>
                    <span className={styles.chip}>
                      {post.tags?.[0]?.name ?? "Blog"}
                    </span>
                    <span className={styles.chip}>
                      {readMinutes(post.content)} min read
                    </span>
                  </span>
                  <h3 className={styles.title}>{post.title}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </LayoutWrapper>
    </section>
  );
}
