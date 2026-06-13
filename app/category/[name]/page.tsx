import type { Metadata } from "next";
import Link from "next/link";
import { getArticles } from "@/lib/api";
import ArticleCard from "@/components/ArticleCard";
import EmptyState from "@/components/EmptyState";
import ZelligeDivider from "@/components/ZelligeDivider";
import { SITE_NAME } from "@/lib/site";

type Props = {
  params: Promise<{ name: string }>;
  searchParams: Promise<{ page?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  const category = decodeURIComponent(name);
  return {
    title: category,
    description: `Tous les articles de la rubrique ${category} sur ${SITE_NAME}.`,
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { name } = await params;
  const sp = await searchParams;
  const category = decodeURIComponent(name);
  const page = Math.max(1, Number.parseInt(sp.page ?? "1", 10) || 1);

  const { articles, total, pages } = await getArticles({
    category,
    page,
    limit: 12,
  });

  const categoryPath = `/category/${encodeURIComponent(category)}`;

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 md:px-8">
      <header className="flex items-end gap-6">
        <div
          aria-hidden="true"
          className="arch pattern-tile hidden h-24 w-16 border border-terre/30 md:block"
        />
        <div>
          <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.35em] text-olive">
            Rubrique
          </p>
          <h1 className="mt-1 font-display text-4xl font-semibold md:text-5xl">
            {category}
          </h1>
          {total > 0 && (
            <p className="mt-2 text-sm text-encre/60">
              {total} article{total > 1 ? "s" : ""} dans cette rubrique
            </p>
          )}
        </div>
      </header>
      <ZelligeDivider className="mt-8" />

      {articles.length === 0 ? (
        <EmptyState
          title="Rien à lire ici pour l'instant…"
          message={`La rubrique « ${category} » attend ses premières chroniques. Repassez bientôt, l'encre sèche encore.`}
          showHomeLink
        />
      ) : (
        <>
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article._id} article={article} />
            ))}
          </div>

          {pages > 1 && (
            <nav
              aria-label="Pagination"
              className="mt-16 flex items-center justify-center gap-6"
            >
              {page > 1 ? (
                <Link
                  href={`${categoryPath}?page=${page - 1}`}
                  className="rounded-full border border-terre/40 bg-creme px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-terre transition-colors hover:bg-terre hover:text-creme"
                >
                  ← Précédent
                </Link>
              ) : (
                <span className="rounded-full border border-encre/15 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-encre/30">
                  ← Précédent
                </span>
              )}
              <span className="text-xs uppercase tracking-[0.25em] text-olive">
                Page {page} sur {pages}
              </span>
              {page < pages ? (
                <Link
                  href={`${categoryPath}?page=${page + 1}`}
                  className="rounded-full border border-terre/40 bg-creme px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-terre transition-colors hover:bg-terre hover:text-creme"
                >
                  Suivant →
                </Link>
              ) : (
                <span className="rounded-full border border-encre/15 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-encre/30">
                  Suivant →
                </span>
              )}
            </nav>
          )}
        </>
      )}
    </div>
  );
}
