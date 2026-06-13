import { getArticles } from "@/lib/api";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export async function GET() {
  const { articles } = await getArticles({ limit: 20 });

  const items = articles
    .map((article) => {
      const link = `${SITE_URL}/article/${article.slug}`;
      const parts = [
        `      <title>${escapeXml(article.title)}</title>`,
        `      <link>${link}</link>`,
        `      <guid isPermaLink="true">${link}</guid>`,
      ];
      if (article.excerpt) {
        parts.push(
          `      <description>${escapeXml(article.excerpt)}</description>`
        );
      }
      if (article.category) {
        parts.push(
          `      <category>${escapeXml(article.category)}</category>`
        );
      }
      if (article.publishedAt) {
        parts.push(
          `      <pubDate>${new Date(article.publishedAt).toUTCString()}</pubDate>`
        );
      }
      return `    <item>\n${parts.join("\n")}\n    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(SITE_NAME)}</title>
    <link>${SITE_URL}</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>
    <language>fr</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
