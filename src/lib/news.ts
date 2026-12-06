// Un solo formato de tarjeta de noticia para la portada, el listado y el detalle.
import type { NewsPost } from "./data/types";
import { formatDate, readingMinutes } from "./format.ts";
import { newsCategories, newsHref } from "./site.ts";

export type NewsCard = {
  slug: string;
  href: string;
  title: string;
  excerpt: string;
  categoryId: string;
  categoryLabel: string;
  publishedAt: string;
  dateLabel: string;
  readingMinutes: number;
  author?: NewsPost["author"];
  cover?: NewsPost["cover"];
};

export const toNewsCard = (n: NewsPost): NewsCard => ({
  slug: n.slug,
  href: newsHref(n.slug),
  title: n.title,
  excerpt: n.excerpt,
  categoryId: n.category,
  categoryLabel: newsCategories.find((c) => c.id === n.category)?.label ?? n.category,
  publishedAt: n.publishedAt,
  dateLabel: formatDate(n.publishedAt),
  readingMinutes: readingMinutes(n.body),
  author: n.author,
  cover: n.cover,
});

/** La marcada como destacada o, si no hay, la más reciente; el resto va al índice sin repetirla. Recibe la lista ya ordenada. */
export function splitFeatured<T extends { featured?: boolean }>(sorted: T[]) {
  const featured = sorted.find((n) => n.featured) ?? sorted[0];
  return { featured, rest: sorted.filter((n) => n !== featured) };
}
