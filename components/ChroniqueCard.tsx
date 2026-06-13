import Link from "next/link";
import type { Article } from "@/lib/api";
import ArticleImage from "@/components/ArticleImage";
import { formatDate } from "@/lib/format";

export default function ChroniqueCard({ article }: { article: Article }) {
  const href = `/article/${article.slug}`;
  return (
    <article className="group w-60 shrink-0 snap-start md:w-72">
      <Link
        href={href}
        className="arch relative block aspect-[3/4] overflow-hidden"
      >
        <ArticleImage
          article={article}
          sizes="288px"
          className="transition-transform duration-500 group-hover:scale-[1.05]"
        />
      </Link>
      <div className="mt-4 border-l-2 border-terre/40 pl-3">
        {article.category && (
          <p className="text-[0.6rem] font-extrabold uppercase tracking-[0.3em] text-olive">
            {article.category}
          </p>
        )}
        <h3 className="mt-1 font-display text-lg font-semibold leading-snug">
          <Link href={href} className="transition-colors hover:text-terre">
            {article.title}
          </Link>
        </h3>
        <p className="mt-1.5 text-[0.6rem] uppercase tracking-[0.2em] text-encre/50">
          {formatDate(article.publishedAt)}
        </p>
      </div>
    </article>
  );
}
