import { Fragment } from "react";
import Link from "next/link";
import { getArticles } from "@/lib/api";
import AdSlot from "@/components/AdSlot";
import ArticleImage from "@/components/ArticleImage";
import ChroniqueCard from "@/components/ChroniqueCard";
import EmptyState from "@/components/EmptyState";
import FeatureRow from "@/components/FeatureRow";
import ZelligeDivider from "@/components/ZelligeDivider";
import { formatDate } from "@/lib/format";

function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="flex items-end justify-between gap-6">
      <div>
        <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.35em] text-olive">
          {kicker}
        </p>
        <h2 className="mt-1 font-display text-3xl font-semibold md:text-4xl">
          {title}
        </h2>
      </div>
      <span
        aria-hidden="true"
        className="mb-2 hidden text-xs tracking-[0.6em] text-terre/60 sm:inline"
      >
        ◆◆◆
      </span>
    </div>
  );
}

export default async function HomePage() {
  const [latest, featured] = await Promise.all([
    getArticles({ limit: 12 }),
    getArticles({ featured: true, limit: 1 }),
  ]);
  const hero = featured.articles[0] ?? latest.articles[0];

  if (!hero) {
    return (
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <EmptyState />
      </div>
    );
  }

  const rest = latest.articles.filter((a) => a.slug !== hero.slug);
  const features = rest.slice(0, 4);
  const chroniques = rest.slice(4);
  const adAfterIndex = Math.min(1, features.length - 1);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 md:px-8 md:pt-12">
      {/* ——— Une : image hors gabarit + cartouche en débord ——— */}
      <section aria-label="À la une">
        <div className="relative">
          <Link
            href={`/article/${hero.slug}`}
            className="relative block aspect-[16/10] overflow-hidden rounded-2xl md:aspect-[21/10]"
          >
            <ArticleImage
              article={hero}
              sizes="(min-width: 1152px) 1088px, 100vw"
              priority
            />
          </Link>
          <div
            aria-hidden="true"
            className="arch absolute -top-5 right-8 hidden h-28 w-20 items-end justify-center border border-terre/30 bg-creme/90 pb-3 backdrop-blur-sm lg:flex"
          >
            <span className="text-[0.55rem] font-bold uppercase tracking-[0.4em] text-terre">
              Médina
            </span>
          </div>
        </div>

        <div className="relative z-10 -mt-16 max-w-xl rounded-2xl bg-creme p-6 shadow-xl shadow-encre/15 md:-mt-28 md:ml-10 md:p-10">
          {hero.category && (
            <p className="text-xs font-extrabold uppercase tracking-[0.3em] text-terre">
              <Link
                href={`/category/${encodeURIComponent(hero.category)}`}
                className="transition-colors hover:text-olive"
              >
                {hero.category}
              </Link>
            </p>
          )}
          <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.08] md:text-5xl">
            <Link
              href={`/article/${hero.slug}`}
              className="transition-colors hover:text-terre"
            >
              {hero.title}
            </Link>
          </h1>
          {hero.excerpt && (
            <p className="mt-4 leading-relaxed text-encre/75 md:text-lg">
              {hero.excerpt}
            </p>
          )}
          <p className="mt-5 text-[0.65rem] uppercase tracking-[0.25em] text-olive">
            Par {hero.author?.name || "Rédaction"} —{" "}
            {formatDate(hero.publishedAt)}
          </p>
        </div>
      </section>

      {/* ——— Dossiers en alternance image gauche / droite ——— */}
      {features.length > 0 && (
        <section aria-label="Les dossiers" className="mt-20">
          <SectionHeading kicker="Le grand récit" title="Les dossiers" />
          <ZelligeDivider className="mt-6" />
          <div className="mt-12 space-y-16">
            {features.map((article, index) => (
              <Fragment key={article._id}>
                <FeatureRow article={article} reverse={index % 2 === 1} />
                {index === adAfterIndex && (
                  <div className="rounded-2xl border border-olive/25 bg-creme p-4 md:p-6">
                    <AdSlot
                      slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOP}
                      label="Publicité"
                      className="min-h-[140px]"
                    />
                  </div>
                )}
              </Fragment>
            ))}
          </div>
        </section>
      )}

      {/* ——— Chroniques : bandeau à faire défiler ——— */}
      {chroniques.length > 0 && (
        <section aria-label="Chroniques" className="mt-20">
          <div className="flex items-end justify-between gap-6">
            <SectionHeading kicker="Au fil des ruelles" title="Chroniques" />
            <p className="mb-2 hidden shrink-0 text-[0.6rem] uppercase tracking-[0.3em] text-encre/50 md:block">
              Faire défiler →
            </p>
          </div>
          <ZelligeDivider className="mt-6" />
          <div className="chroniques-scroll mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-5 md:gap-8">
            {chroniques.map((article) => (
              <ChroniqueCard key={article._id} article={article} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
