import Link from "next/link";
import { getCategories } from "@/lib/api";
import { formatDateLong } from "@/lib/format";
import { SITE_TAGLINE } from "@/lib/site";

export default async function SiteHeader() {
  const categories = await getCategories();
  const today = formatDateLong(new Date());

  return (
    <header>
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="flex items-center justify-between border-b border-encre/10 py-2 text-[0.65rem] uppercase tracking-[0.25em] text-olive">
          <span>{today}</span>
          <span className="hidden sm:block">Tunis · Tunisie</span>
        </div>

        <div className="py-7 md:py-9">
          <Link href="/" className="group inline-flex items-center gap-4">
            <span className="arch relative block h-14 w-10 bg-terre transition-colors group-hover:bg-olive">
              <span
                aria-hidden="true"
                className="absolute bottom-2.5 left-1/2 block h-3 w-3 -translate-x-1/2 rotate-45 bg-creme"
              />
            </span>
            <span>
              <span className="block font-display text-4xl font-semibold leading-none tracking-tight md:text-5xl">
                Médina <span className="italic text-terre">Post</span>
              </span>
              <span className="mt-2 block text-xs uppercase tracking-[0.35em] text-olive">
                {SITE_TAGLINE}
              </span>
            </span>
          </Link>
        </div>

        <nav
          aria-label="Rubriques"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 pb-4 text-xs font-bold uppercase tracking-[0.2em]"
        >
          <Link href="/" className="text-encre transition-colors hover:text-terre">
            Accueil
          </Link>
          {categories.map((category) => (
            <Link
              key={category}
              href={`/category/${encodeURIComponent(category)}`}
              className="text-olive transition-colors hover:text-terre"
            >
              {category}
            </Link>
          ))}
        </nav>
      </div>
      <div className="zellige-divider" aria-hidden="true" />
    </header>
  );
}
