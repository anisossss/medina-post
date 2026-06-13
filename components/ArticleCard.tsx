import Link from "next/link";
import type { Article } from "@/lib/api";
import ArticleImage from "@/components/ArticleImage";
import { formatDate } from "@/lib/format";

export default function ArticleCard({ article }: { article: Article }) {
  const href = `/article/${article.slug}`;
  return (
    <article className="group flex flex-col">
      <Link
        href={href}
        className="relative block aspect-[3/2] overflow-hidden rounded-2xl"
      >
        <ArticleImage
          article={article}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </Link>
      {article.category && (
        <p className="mt-4 text-[0.65rem] font-extrabold uppercase tracking-[0.3em] text-olive">
          <Link
            href={`/category/${encodeURIComponent(article.category)}`}
            className="transition-colors hover:text-terre"
          >
            {article.category}
          </Link>
        </p>
      )}
      <h3 className="mt-2 font-display text-xl font-semibold leading-snug">
        <Link href={href} className="transition-colors hover:text-terre">
          {article.title}
        </Link>
      </h3>
      {article.excerpt && (
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-encre/70">
          {article.excerpt}
        </p>
      )}
      <p className="mt-3 text-[0.65rem] uppercase tracking-[0.2em] text-encre/50">
        {formatDate(article.publishedAt)}
      </p>
    </article>
  );
}
