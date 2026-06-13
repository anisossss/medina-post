import Link from "next/link";
import type { Article } from "@/lib/api";
import ArticleImage from "@/components/ArticleImage";
import { formatDate } from "@/lib/format";

export default function FeatureRow({
  article,
  reverse = false,
}: {
  article: Article;
  reverse?: boolean;
}) {
  const href = `/article/${article.slug}`;
  return (
    <article
      className={`group flex flex-col gap-6 md:items-center md:gap-12 ${
        reverse ? "md:flex-row-reverse" : "md:flex-row"
      }`}
    >
      <Link
        href={href}
        className="relative block aspect-[4/3] w-full overflow-hidden rounded-2xl md:w-1/2"
      >
        <ArticleImage
          article={article}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </Link>
      <div className="md:w-1/2">
        {article.category && (
          <p className="text-xs font-extrabold uppercase tracking-[0.3em] text-terre">
            <Link
              href={`/category/${encodeURIComponent(article.category)}`}
              className="transition-colors hover:text-olive"
            >
              {article.category}
            </Link>
          </p>
        )}
        <h3 className="mt-3 font-display text-2xl font-semibold leading-tight md:text-3xl">
          <Link href={href} className="transition-colors hover:text-terre">
            {article.title}
          </Link>
        </h3>
        {article.excerpt && (
          <p className="mt-4 leading-relaxed text-encre/75">{article.excerpt}</p>
        )}
        <p className="mt-4 text-[0.65rem] uppercase tracking-[0.25em] text-olive">
          Par {article.author?.name || "Rédaction"} ·{" "}
          {formatDate(article.publishedAt)}
        </p>
        <Link
          href={href}
          className="mt-5 inline-block text-sm font-bold text-terre transition-colors hover:text-encre"
        >
          Lire la chronique →
        </Link>
      </div>
    </article>
  );
}
