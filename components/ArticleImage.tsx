import Image from "next/image";
import type { Article } from "@/lib/api";

export default function ArticleImage({
  article,
  sizes,
  className = "",
  priority = false,
}: {
  article: Article;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  const src = article.coverImage?.url;
  if (!src) {
    return (
      <div
        className={`pattern-tile absolute inset-0 ${className}`}
        aria-hidden="true"
      />
    );
  }
  return (
    <Image
      src={src}
      alt={article.coverImage?.alt || article.title}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
    />
  );
}
