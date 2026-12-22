"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Blog.module.css";

export type BlogListPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  dateLabel: string;
  image: string;
  alt: string;
  tags: { slug: string; name: string }[];
};

/**
 * The blog's posts with a search box and topic chips, as on Nier's blog.
 * The newest post runs wide at the top; the rest sit three across. The
 * search and topic go in the address (?q=, ?tag=) so a filtered list can
 * be shared, and a post's topic chip links straight to it.
 */
export default function BlogList({
  posts,
  initialTag,
  initialQuery,
}: {
  posts: BlogListPost[];
  initialTag: string;
  initialQuery: string;
}) {
  const tags = useMemo(() => {
    const map = new Map<string, string>();
    for (const p of posts) for (const t of p.tags) map.set(t.slug, t.name);
    return [...map].map(([slug, name]) => ({ slug, name }));
  }, [posts]);

  const [tag, setTag] = useState(
    tags.some((t) => t.slug === initialTag) ? initialTag : "all",
  );
  const [query, setQuery] = useState(initialQuery);

  function sync(nextTag: string, nextQuery: string) {
    const params = new URLSearchParams();
    if (nextTag !== "all") params.set("tag", nextTag);
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    const qs = params.toString();
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${qs ? `?${qs}` : ""}`,
    );
  }

  const q = query.trim().toLowerCase();
  const shown = posts.filter(
    (p) =>
      (tag === "all" || p.tags.some((t) => t.slug === tag)) &&
      (!q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.tags.some((t) => t.name.toLowerCase().includes(q))),
  );
  const filtered = tag !== "all" || !!q;

  return (
    <div>
      <div className={styles.toolbar}>
        <ul className={styles.chips}>
          {[{ slug: "all", name: "All" }, ...tags].map((t) => (
            <li key={t.slug}>
              <button
                type='button'
                aria-pressed={tag === t.slug}
                className={`${styles.chip} ${tag === t.slug ? styles.chipOn : ""}`}
                onClick={() => {
                  setTag(t.slug);
                  sync(t.slug, query);
                }}
              >
                {t.name}
              </button>
            </li>
          ))}
        </ul>

        <label className={styles.search}>
          <svg viewBox='0 0 24 24' aria-hidden='true'>
            <circle cx='11' cy='11' r='7' />
            <path d='M20 20l-3.5-3.5' />
          </svg>
          <span className={styles.srOnly}>Search the blog</span>
          <input
            type='search'
            value={query}
            placeholder='Search the blog'
            onChange={(e) => {
              setQuery(e.target.value);
              sync(tag, e.target.value);
            }}
          />
        </label>
      </div>

      {filtered && (
        <p className={styles.status} role='status'>
          {shown.length === 0
            ? "No posts match. Try another word or topic."
            : `${shown.length} post${shown.length === 1 ? "" : "s"}`}
        </p>
      )}

      {/* Two under the newest when that's all there is, so no gap */}
      <ul
        className={`${styles.grid} ${!filtered && shown.length === 3 ? styles.twoUp : ""}`}
      >
        {shown.map((p, i) => (
          <li
            key={p.slug}
            className={!filtered && i === 0 ? styles.featured : undefined}
          >
            <Link href={`/blog/${p.slug}`} className={styles.card}>
              <span className={styles.imageWrap}>
                <Image
                  src={p.image}
                  alt={p.alt}
                  fill
                  sizes={
                    !filtered && i === 0
                      ? "(max-width: 968px) 100vw, 60vw"
                      : "(max-width: 568px) 100vw, (max-width: 968px) 50vw, 33vw"
                  }
                  className={styles.image}
                />
              </span>
              <span className={styles.body}>
                <span className={styles.meta}>
                  {p.tags[0] && (
                    <span className={styles.tag}>{p.tags[0].name}</span>
                  )}
                  <time className={styles.date} dateTime={p.date}>
                    {p.dateLabel}
                  </time>
                </span>
                <span className={styles.title}>{p.title}</span>
                <span className={styles.excerpt}>{p.excerpt}</span>
                <span className={styles.read}>
                  Read the post
                  <svg viewBox='0 0 24 24' aria-hidden='true'>
                    <path d='M5 12h13M13 6l6 6-6 6' />
                  </svg>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
