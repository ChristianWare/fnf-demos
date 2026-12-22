import type { Metadata } from "next";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import PageHero from "@/components/shared/PageHero/PageHero";
import BlogList from "@/components/BlogPage/BlogList";
import FinalCta from "@/components/HomePage/FinalCta/FinalCta";
import RoseFinalCta from "@/designs/rose/RoseFinalCta/RoseFinalCta";
import styles from "@/components/BlogPage/Blog.module.css";
import { getLocalPosts, postDate } from "@/lib/blogLocal";
import { getBrand } from "@/lib/brand";
import { getMarket } from "@/lib/market";
import { getDesign } from "@/lib/design";
import { BUSINESS_REF } from "@/lib/schema";

const FALLBACK_IMAGES = [
  "/images/blog/blog1.jpg",
  "/images/blog/blog2.jpg",
  "/images/blog/blog3.jpg",
];

export async function generateMetadata(): Promise<Metadata> {
  const [brand, market] = await Promise.all([getBrand(), getMarket()]);
  return {
    title: "Blog | Ride Guides & Travel Tips",
    description: `Airport guides, prices, event plans and travel tips for riders in ${market.city}, from ${brand.name}.`,
    // ?tag= and ?q= are filtered copies of this page
    alternates: { canonical: "/blog" },
  };
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string; q?: string }>;
}) {
  const [{ tag, q }, posts, brand, market, design] = await Promise.all([
    searchParams,
    getLocalPosts(),
    getBrand(),
    getMarket(),
    getDesign(),
  ]);

  const list = posts.map((p, i) => ({
    slug: p.slug.current,
    title: p.title,
    excerpt: p.excerpt ?? "",
    date: p.publishedAt,
    dateLabel: postDate(p.publishedAt),
    image: p.coverImage?.src ?? FALLBACK_IMAGES[i % FALLBACK_IMAGES.length],
    alt: p.coverImage?.alt ?? "",
    tags: (p.tags ?? []).map((t) => ({ slug: t.slug.current, name: t.name })),
  }));

  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${brand.name} Blog`,
    description: `Ride guides and travel tips for ${market.city}.`,
    url: "/blog",
    inLanguage: "en-US",
    publisher: BUSINESS_REF,
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `/blog/${p.slug.current}`,
      datePublished: p.publishedAt,
    })),
  };

  return (
    <main>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageHero
        id='blog-heading'
        tag='Blog'
        heading={`Ride guides and travel tips for ${market.city}`}
        intro={`Airport pickups, prices, big nights out and getting around ${market.region}, from the team at ${brand.name}.`}
      />
      <section className={styles.section} aria-label='Posts'>
        <LayoutWrapper paddingNone='paddingNone'>
          {list.length === 0 ? (
            <p className={styles.status}>No posts yet.</p>
          ) : (
            <BlogList
              posts={list}
              initialTag={tag ?? "all"}
              initialQuery={q ?? ""}
            />
          )}
        </LayoutWrapper>
      </section>
      {design === "rose" ? <RoseFinalCta /> : <FinalCta />}
    </main>
  );
}
