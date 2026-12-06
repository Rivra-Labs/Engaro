import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon } from "lucide-react";
import { MarkdownBody } from "@/components/markdown-body";
import { Photo } from "@/components/photo";
import { getNews, getNewsPost } from "@/lib/data";
import { toNewsCard } from "@/lib/news";

// Sitio estático: solo existen las noticias visibles al compilar; el resto da 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getNews()).map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps<"/noticias/[slug]">): Promise<Metadata> {
  const post = await getNewsPost((await params).slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

const font = "[font-family:ui-sans-serif,system-ui,sans-serif]";

/** Detalle único de noticia: lo abren igual la portada y el listado (newsHref). */
export default async function NoticiaPage({ params }: PageProps<"/noticias/[slug]">) {
  const post = await getNewsPost((await params).slug);
  if (!post) notFound();
  const n = toNewsCard(post);

  return (
    <article className={`bg-(--color-background) px-4 py-24 md:px-6 lg:px-8 lg:py-32 ${font}`}>
      <div className="mx-auto w-full max-w-[720px]">
        <Link href="/noticias/" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-(--color-link) hover:text-(--color-link-hover) hover:underline hover:underline-offset-[0.2em]">
          <ArrowLeftIcon aria-hidden className="size-4" />
          Volver a noticias
        </Link>
        <p className="mt-8 text-sm font-medium text-(--color-text-muted)">{n.categoryLabel}</p>
        <h1 className={`mt-3 text-3xl leading-[1.1] font-medium tracking-[-0.025em] text-(--color-text) md:text-4xl lg:text-5xl ${font}`}>{n.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-(--color-text-muted)">{n.excerpt}</p>
        <p className="mt-6 text-sm text-(--color-text-muted)">
          <time dateTime={n.publishedAt}>{n.dateLabel}</time>
          {[n.author?.name, `${n.readingMinutes} min de lectura`].filter(Boolean).map((t) => ` · ${t}`)}
        </p>
      </div>

      {n.cover && (
        <div className="relative mx-auto mt-10 aspect-[16/10] w-full max-w-[1100px] overflow-hidden rounded-2xl">
          <Photo image={n.cover} sizes="(min-width: 1100px) 1100px, 100vw" priority />
        </div>
      )}

      <div className="mx-auto mt-10 w-full max-w-[720px] border-t border-(--color-border) pt-10">
        <MarkdownBody source={post.body} />
      </div>
    </article>
  );
}
