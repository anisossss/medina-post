import Link from "next/link";

export default function EmptyState({
  title = "Le journal arrive bientôt…",
  message = "Nos chroniqueurs arpentent encore les ruelles, carnet en main. Revenez très vite : les premières pages sont sous presse.",
  showHomeLink = false,
}: {
  title?: string;
  message?: string;
  showHomeLink?: boolean;
}) {
  return (
    <div className="mx-auto max-w-xl py-20 text-center">
      <div className="arch pattern-tile relative mx-auto flex h-44 w-32 items-end justify-center border border-terre/30 pb-5">
        <span
          aria-hidden="true"
          className="text-xs tracking-[0.5em] text-terre/70"
        >
          ◆◆◆
        </span>
      </div>
      <h2 className="mt-8 font-display text-3xl font-semibold text-terre">
        {title}
      </h2>
      <p className="mt-4 leading-relaxed text-encre/70">{message}</p>
      {showHomeLink && (
        <Link
          href="/"
          className="mt-8 inline-block rounded-full bg-terre px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-creme transition-colors hover:bg-encre"
        >
          Retour à l&rsquo;accueil
        </Link>
      )}
    </div>
  );
}
