import Link from "next/link";
import { getCategories } from "@/lib/api";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export default async function SiteFooter() {
  const categories = await getCategories();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 bg-encre text-creme">
      <div className="zellige-divider" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-display text-3xl font-semibold">
            Médina <span className="italic text-terre">Post</span>
          </p>
          <p className="mt-2 text-xs uppercase tracking-[0.35em] text-creme/60">
            {SITE_TAGLINE}
          </p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-creme/75">
            {SITE_DESCRIPTION}
          </p>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-terre">
            Rubriques
          </h2>
          {categories.length > 0 ? (
            <ul className="mt-4 space-y-2 text-sm">
              {categories.map((category) => (
                <li key={category}>
                  <Link
                    href={`/category/${encodeURIComponent(category)}`}
                    className="text-creme/80 transition-colors hover:text-creme"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-creme/60">
              Les rubriques s&rsquo;ouvriront avec les premières parutions.
            </p>
          )}
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-terre">
            Suivre le journal
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a
                href="/feed.xml"
                className="text-creme/80 transition-colors hover:text-creme"
              >
                Fil RSS
              </a>
            </li>
            <li>
              <a
                href="/sitemap.xml"
                className="text-creme/80 transition-colors hover:text-creme"
              >
                Plan du site
              </a>
            </li>
            <li>
              <Link
                href="/"
                className="text-creme/80 transition-colors hover:text-creme"
              >
                La une du jour
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-creme/15 py-5 text-center text-xs tracking-wide text-creme/55">
        © {year} {SITE_NAME} — Tous droits réservés.
      </div>
    </footer>
  );
}
