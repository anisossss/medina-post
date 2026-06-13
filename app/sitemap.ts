import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/api";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: new Date() },
  ];
  try {
    const { articles } = await getArticles({ limit: 100 });
    return [
      ...base,
      ...articles.map((article) => ({
        url: `${SITE_URL}/article/${article.slug}`,
        lastModified: article.publishedAt
          ? new Date(article.publishedAt)
          : new Date(),
      })),
    ];
  } catch {
    return base;
  }
}
