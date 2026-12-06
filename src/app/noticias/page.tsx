import type { Metadata } from "next";
import { NewsIndex } from "@/components/news-index";
import { getNews } from "@/lib/data";
import { splitFeatured, toNewsCard } from "@/lib/news";
import { newsCategories } from "@/lib/site";

export const metadata: Metadata = {
  title: "Noticias",
  description: "Carreras, resultados y momentos que compartimos dentro y fuera de la ruta.",
};

export default async function NoticiasPage() {
  const { featured, rest } = splitFeatured(await getNews());

  return (
    <NewsIndex
      title="Lo que se vive en el club."
      description="Carreras, resultados y momentos que compartimos dentro y fuera de la ruta."
      featured={featured && toNewsCard(featured)}
      items={rest.map(toNewsCard)}
      categories={newsCategories}
    />
  );
}
