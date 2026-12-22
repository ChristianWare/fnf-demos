import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import type { MDXComponents } from "mdx/types";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import PageNav from "@/components/shared/PageHero/PageNav";
import FinalCta from "@/components/HomePage/FinalCta/FinalCta";
import RoseFinalCta from "@/designs/rose/RoseFinalCta/RoseFinalCta";
import { postComponents } from "@/components/BlogPage/postComponents";
import styles from "@/components/BlogPage/BlogPost.module.css";
import { getAllPosts, slugify } from "@/lib/blog";
import { getLocalPost, getLocalPosts, postDate } from "@/lib/blogLocal";
import { getBrand } from "@/lib/brand";
import { getMarket } from "@/lib/market";
import { getDesign } from "@/lib/design";
import { fleetFor } from "@/lib/fleetDetails";
import { getFleetRatesBySlug } from "@/lib/booking/publicRates";
import { siteOrigin } from "@/lib/platform/origin";
import { BUSINESS_REF } from "@/lib/schema";

type Params = { slug: string };

const FALLBACK_IMAGES = [
  "/images/blog/blog1.jpg",
  "/images/blog/blog2.jpg",
  "/images/blog/blog3.jpg",
];

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug.current }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getLocalPost(slug);
  if (!post) return { title: "Post not found", robots: { index: false } };
  const url = `/blog/${post.slug.current}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      tags: post.tags?.map((t) => t.name),
      ...(post.coverImage && { images: [post.coverImage.src] }),
    },
  };
}

function getText(children: ReactNode): string {
  if (typeof children === "string") return children;
  if (typeof children === "number") return String(children);
  if (Array.isArray(children)) return children.map(getText).join("");
  if (children && typeof children === "object" && "props" in children)
    return getText(
      (children as { props: { children?: ReactNode } }).props.children,
    );
  return "";
}

const mdxComponents: MDXComponents = {
  h2: ({ children }) => (
    <h2 id={slugify(getText(children))} className={`${styles.ptH2} h4`}>
      {children}
    </h2>
  ),
  h3: ({ children }) => <h3 className={`${styles.ptH3} h6`}>{children}</h3>,
  p: ({ children }) => <p className={styles.ptP}>{children}</p>,
  ul: ({ children }) => <ul className={styles.ptUl}>{children}</ul>,
  ol: ({ children }) => <ol className={styles.ptOl}>{children}</ol>,
  li: ({ children }) => <li className={styles.ptLi}>{children}</li>,
  strong: ({ children }) => (
    <strong className={styles.ptStrong}>{children}</strong>
  ),
  hr: () => <hr className={styles.ptHr} />,
  a: ({ href, children }) => {
    const url = href || "#";
    const external = /^https?:\/\//.test(url);
    return external ? (
      <a
        href={url}
        target='_blank'
        rel='noopener noreferrer'
        className={styles.ptLink}
      >
        {children}
      </a>
    ) : (
      <Link href={url} className={styles.ptLink}>
        {children}
      </Link>
    );
  },
  table: ({ children }) => (
    <div className={styles.ptTableWrap}>
      <table className={styles.ptTable}>{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className={styles.ptThead}>{children}</thead>,
  th: ({ children }) => <th className={styles.ptTh}>{children}</th>,
  td: ({ children }) => <td className={styles.ptTd}>{children}</td>,
};

function Contents({ headings }: { headings: { text: string; id: string }[] }) {
  return (
    <ol className={styles.toc}>
      {headings.map((h) => (
        <li key={h.id}>
          <a href={`#${h.id}`} className={styles.tocLink}>
            {h.text}
          </a>
        </li>
      ))}
    </ol>
  );
}

const SHARE_ICONS = {
  facebook: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
  linkedin:
    "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z",
  x: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
};

export default async function Page({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = await getLocalPost(slug);
  if (!post) notFound();

  const [brand, market, design, rates, origin, all] = await Promise.all([
    getBrand(),
    getMarket(),
    getDesign(),
    getFleetRatesBySlug(),
    siteOrigin(),
    getLocalPosts(),
  ]);

  const components = {
    ...mdxComponents,
    ...postComponents({ rates, fleet: fleetFor(market) }, brand),
  };
  const others = all.filter((p) => p._id !== post._id).slice(0, 3);
  const url = `${origin}/blog/${post.slug.current}`;
  const initials = brand.name
    .split(/\s+/)
    .filter((w) => /^[A-Za-z0-9]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

  const shares = [
    {
      key: "facebook" as const,
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    },
    {
      key: "linkedin" as const,
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    },
    {
      key: "x" as const,
      label: "X",
      href: `https://x.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}`,
    },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt ?? "",
    url,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: { "@type": "Organization", name: brand.name },
    publisher: BUSINESS_REF,
    ...(post.coverImage && {
      image: { "@type": "ImageObject", url: `${origin}${post.coverImage.src}` },
    }),
    ...(post.tags?.length && {
      keywords: post.tags.map((t) => t.name).join(", "),
    }),
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };

  const eventDate = post.eventDate
    ? new Date(`${post.eventDate}T12:00:00Z`).toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      })
    : null;

  return (
    <main className={styles.page}>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageNav />

      <LayoutWrapper paddingNone='paddingNone'>
        <header className={styles.header}>
          <Link href='/blog' className={styles.back}>
            ← All posts
          </Link>
          {post.tags?.length ? (
            <ul className={styles.tags}>
              {post.tags.map((t) => (
                <li key={t._id}>
                  <Link
                    href={`/blog?tag=${t.slug.current}`}
                    className={styles.chip}
                  >
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
          <h1 className={`${styles.heading} h2`}>{post.title}</h1>
          {post.excerpt && <p className={styles.excerpt}>{post.excerpt}</p>}
          {eventDate && <p className={styles.eventDate}>{eventDate}</p>}
        </header>

        {post.coverImage && (
          <div className={styles.cover}>
            <Image
              src={post.coverImage.src}
              alt={post.coverImage.alt || post.title}
              fill
              priority
              sizes='(max-width: 1400px) 100vw, 1400px'
              className={styles.coverImg}
            />
          </div>
        )}

        <div className={styles.authorBar}>
          <div className={styles.author}>
            <span className={styles.avatar} aria-hidden='true'>
              {initials || "•"}
            </span>
            <span>
              <span className={styles.authorName}>{brand.name}</span>
              <span className={styles.authorMeta}>
                <time dateTime={post.publishedAt}>
                  {postDate(post.publishedAt)}
                </time>
              </span>
            </span>
          </div>
          <div className={styles.share}>
            <span className={styles.shareLabel}>Share</span>
            {shares.map((s) => (
              <a
                key={s.key}
                href={s.href}
                target='_blank'
                rel='noopener noreferrer'
                className={styles.shareBtn}
                aria-label={`Share on ${s.label}`}
              >
                <svg viewBox='0 0 24 24' aria-hidden='true'>
                  <path d={SHARE_ICONS[s.key]} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div className={styles.columns}>
          <aside className={styles.tocCol}>
            <div className={styles.sticky}>
              <span className={styles.sideLabel}>On this page</span>
              <Contents headings={post.headings} />
              {post.relatedLink?.href && post.relatedLink.label && (
                <div className={styles.related}>
                  <span className={styles.sideLabel}>Related</span>
                  <Link
                    href={post.relatedLink.href}
                    className={styles.relatedLink}
                  >
                    {post.relatedLink.label}
                  </Link>
                </div>
              )}
            </div>
          </aside>

          <article className={styles.article}>
            <details className={styles.tocMobile}>
              <summary>On this page</summary>
              <Contents headings={post.headings} />
            </details>
            <MDXRemote
              source={post.content}
              components={components}
              options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
            />
          </article>

          {others.length > 0 && (
            <aside className={styles.moreCol}>
              <div className={styles.sticky}>
                <span className={styles.sideLabel}>More articles</span>
                <ul className={styles.more}>
                  {others.map((p, i) => (
                    <li key={p._id}>
                      <Link
                        href={`/blog/${p.slug.current}`}
                        className={styles.moreCard}
                      >
                        <span className={styles.moreImage}>
                          <Image
                            src={
                              p.coverImage?.src ??
                              FALLBACK_IMAGES[i % FALLBACK_IMAGES.length]
                            }
                            alt={p.coverImage?.alt ?? ""}
                            fill
                            sizes='(max-width: 968px) 50vw, 280px'
                          />
                        </span>
                        <span className={styles.moreDate}>
                          {postDate(p.publishedAt)}
                        </span>
                        <span className={styles.moreTitle}>{p.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href='/blog' className={styles.allPosts}>
                  See all posts
                </Link>
              </div>
            </aside>
          )}
        </div>
      </LayoutWrapper>

      {design === "rose" ? <RoseFinalCta /> : <FinalCta />}
    </main>
  );
}
