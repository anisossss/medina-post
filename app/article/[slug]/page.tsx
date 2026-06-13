import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticle, getArticles } from "@/lib/api";
import AdSlot from "@/components/AdSlot";
import ArticleCard from "@/components/ArticleCard";
import ArticleImage from "@/components/ArticleImage";
import ZelligeDivider from "@/components/ZelligeDivider";
import { formatDate } from "@/lib/format";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) {
    return { title: "Article introuvable" };
  }
  const url = `${SITE_URL}/article/${article.slug}`;
  const title = article.seo?.metaTitle || article.title;
  const description = article.seo?.metaDescription || article.excerpt || "";
  const ogImage = article.seo?.ogImage || article.coverImage?.url;

  return {
    title,
    description,
    alternates: {
      canonical: article.seo?.canonicalUrl || url,
    },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      siteName: SITE_NAME,
      images: ogImage ? [ogImage] : undefined,
      publishedTime: article.publishedAt,
      tags: article.tags,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
    robots: { index: !article.seo?.noIndex },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const related = article.category
    ? await getArticles({
        category: article.category,
        exclude: article.slug,
        limit: 3,
      })
    : { articles: [] };
  const relatedArticles = related.articles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  const url = `${SITE_URL}/article/${article.slug}`;
  const ogImage = article.seo?.ogImage || article.coverImage?.url;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.seo?.metaDescription || article.excerpt || "",
    image: ogImage ? [ogImage] : undefined,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: [
      { "@type": "Person", name: article.author?.name || "Rédaction" },
    ],
    publisher: {
      "@type": "NewsMediaOrganization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    articleSection: article.category,
    keywords: (article.seo?.keywords?.length
      ? article.seo.keywords
      : article.tags || []
    ).join(", "),
    inLanguage: "fr",
  };

  return (
    <article className="mx-auto max-w-6xl px-4 pt-10 md:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="mx-auto max-w-3xl text-center">
        {article.category && (
          <Link
            href={`/category/${encodeURIComponent(article.category)}`}
            className="inline-block rounded-full bg-terre px-4 py-1.5 text-[0.65rem] font-extrabold uppercase tracking-[0.25em] text-creme transition-colors hover:bg-olive"
          >
            {article.category}
          </Link>
        )}
        <h1 className="mt-6 font-display text-3xl font-semibold leading-[1.1] md:text-5xl">
          {article.title}
        </h1>
        {article.excerpt && (
          <p className="mt-5 text-lg italic leading-relaxed text-encre/70">
            {article.excerpt}
          </p>
        )}
        <p className="mt-6 text-[0.65rem] uppercase tracking-[0.3em] text-olive">
          Par {article.author?.name || "Rédaction"} —{" "}
          {formatDate(article.publishedAt)}
        </p>
      </header>

      <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl md:aspect-[21/9]">
        <ArticleImage
          article={article}
          sizes="(min-width: 1152px) 1088px, 100vw"
          priority
        />
      </div>

      <div
        className="article-body mx-auto mt-12 max-w-3xl"
        dangerouslySetInnerHTML={{ __html: article.content || "" }}
      />

      {article.tags && article.tags.length > 0 && (
        <div className="mx-auto mt-10 flex max-w-3xl flex-wrap gap-2">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-olive/40 bg-creme px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.15em] text-olive"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Encart publicitaire de fin d'article, encadré comme un cartouche éditorial */}
      <div className="mx-auto mt-14 max-w-3xl rounded-2xl border border-olive/25 bg-creme p-4 md:p-6">
        <AdSlot
          slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_INARTICLE}
          label="Publicité"
          className="min-h-[160px]"
        />
      </div>

      {relatedArticles.length > 0 && (
        <section aria-label="À lire aussi" className="mt-20">
          <ZelligeDivider />
          <h2 className="mt-10 font-display text-3xl font-semibold">
            À lire aussi
          </h2>
          <div className="mt-8 grid gap-8 pb-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedArticles.map((a) => (
              <ArticleCard key={a._id} article={a} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
