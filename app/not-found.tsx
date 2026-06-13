import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <div className="arch pattern-tile relative mx-auto flex h-48 w-36 items-end justify-center border border-terre/30 pb-6">
        <span className="font-display text-5xl font-semibold text-terre">
          404
        </span>
      </div>
      <h1 className="mt-8 font-display text-3xl font-semibold md:text-4xl">
        Cette ruelle ne mène nulle part
      </h1>
      <p className="mt-4 leading-relaxed text-encre/70">
        La page que vous cherchez s&rsquo;est perdue dans le dédale de la
        médina. Revenez sur la place principale et reprenez votre lecture.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-terre px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-creme transition-colors hover:bg-encre"
      >
        Retour à l&rsquo;accueil
      </Link>
    </div>
  );
}
