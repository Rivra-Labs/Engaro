"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { ArrowUpRightIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Photo } from "@/components/photo";
import type { NewsCard } from "@/lib/news";

type NewsIndexProps = {
  title: string;
  description: string;
  featured?: NewsCard;
  /** Índice ya ordenado (más recientes primero) y sin la destacada. */
  items: NewsCard[];
  /** La primera opción debe tener id "all" (Todas). */
  categories: { id: string; label: string }[];
};

const font = "[font-family:ui-sans-serif,system-ui,sans-serif]";
const ALL = "all";

/** Listado editorial: cabecera, noticia destacada, filtros por categoría con contador y filas enlazadas. */
export function NewsIndex({ title, description, featured, items, categories }: NewsIndexProps) {
  const id = useId();
  const [cat, setCat] = useState(ALL);
  const visible = useMemo(() => (cat === ALL ? items : items.filter((n) => n.categoryId === cat)), [items, cat]);
  const counts = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c.id === ALL ? items.length : items.filter((n) => n.categoryId === c.id).length])),
    [items, categories],
  );
  const noun = (n: number) => `${n} ${n === 1 ? "noticia" : "noticias"}`;

  return (
    <section aria-labelledby={`${id}-t`} className={`bg-(--color-background) ${font}`}>
      <div className="mx-auto w-full max-w-[1400px] px-4 py-24 md:px-6 lg:px-8 lg:py-32">
        <div className="max-w-[672px]">
          <h1 id={`${id}-t`} className={`text-3xl leading-[1.08] font-medium tracking-[-0.025em] text-(--color-text) md:text-4xl lg:text-5xl ${font}`}>
            {title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-(--color-text-muted) lg:text-lg">{description}</p>
        </div>

        {!featured ? (
          <p className="mt-12 rounded-2xl border border-(--color-border) bg-(--color-surface) p-6 text-(--color-text) lg:mt-16">Todavía no hay noticias publicadas.</p>
        ) : (
          <>
            <article className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-12">
              {/* Imagen fuera del orden de tabulación: el título ya enlaza a la misma noticia. */}
              <Link href={featured.href} tabIndex={-1} aria-hidden className="relative block aspect-[16/10] overflow-hidden rounded-2xl bg-(--color-highlight) lg:col-span-7">
                <Photo image={featured.cover} sizes="(min-width: 1024px) 58vw, 100vw" priority label="Foto de la noticia" />
              </Link>
              <div className="flex flex-col lg:col-span-4 lg:col-start-9">
                <p className="text-sm text-(--color-text-muted)">
                  {featured.categoryLabel} · <time dateTime={featured.publishedAt}>{featured.dateLabel}</time> · {featured.readingMinutes} min de lectura
                </p>
                <h2 className={`mt-3 text-2xl leading-[1.15] font-medium tracking-[-0.01em] text-(--color-text) lg:text-3xl ${font}`}>
                  <Link href={featured.href} className="hover:text-(--color-link-hover) hover:underline hover:underline-offset-[0.2em]">
                    {featured.title}
                  </Link>
                </h2>
                <p className="mt-4 text-base leading-[26px] text-(--color-text-muted)">{featured.excerpt}</p>
                {featured.author && (
                  <div className="mt-6 lg:mt-auto lg:pt-8">
                    <Author author={featured.author} />
                  </div>
                )}
              </div>
            </article>

            <div className="mt-12 flex flex-col gap-3 lg:mt-16 lg:flex-row lg:items-center lg:justify-between">
              {/* En móvil las píldoras se deslizan dentro del grupo sin ensanchar la página; el padding deja ver el foco. */}
              <div role="group" aria-label="Filtrar por categoría" className="-mx-4 overflow-x-auto px-4 py-1 [scrollbar-width:none] md:mx-0 md:px-0">
                <div className="flex w-max gap-2 md:w-auto md:flex-wrap">
                  {categories.map((c) => {
                    const on = c.id === cat;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setCat(c.id)}
                        className={cn(
                          "inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm leading-5 font-medium whitespace-nowrap transition-colors duration-200 motion-reduce:transition-none",
                          on
                            ? "border-(--color-primary) bg-(--color-primary) text-(--color-on-primary) hover:border-(--color-primary-hover) hover:bg-(--color-primary-hover)"
                            : "border-(--color-control-border) bg-(--color-surface) text-(--color-text) hover:bg-(--color-highlight)",
                        )}
                      >
                        {c.label}
                        <span className={on ? "text-(--color-on-primary)" : "text-(--color-text-muted)"}>{counts[c.id] ?? 0}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <p aria-live="polite" className="shrink-0 text-sm text-(--color-text-muted)">
                {noun(visible.length)}
              </p>
            </div>

            {visible.length > 0 ? (
              <ul className="mt-6 flex flex-col gap-2">
                {visible.map((n) => (
                  <li key={n.slug}>
                    <NewsRow news={n} />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-6 flex flex-col items-start gap-3 rounded-2xl border border-(--color-border) bg-(--color-surface) p-6">
                <p className="text-(--color-text)">{items.length ? "No hay noticias en esta categoría." : "No hay más noticias por ahora."}</p>
                {cat !== ALL && (
                  <button
                    type="button"
                    onClick={() => setCat(ALL)}
                    className="min-h-11 text-sm font-medium text-(--color-link) underline underline-offset-[0.2em] hover:text-(--color-link-hover)"
                  >
                    Ver todas las noticias
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

function NewsRow({ news: n }: { news: NewsCard }) {
  return (
    <Link
      href={n.href}
      className="group grid grid-cols-1 gap-3 rounded-2xl px-5 py-6 transition-colors duration-200 hover:bg-(--color-highlight) motion-reduce:transition-none lg:grid-cols-12 lg:items-start lg:gap-6 lg:p-6"
    >
      <p className="flex flex-wrap gap-x-2 text-[13px] leading-5 text-(--color-text-muted) lg:col-span-2 lg:flex-col">
        <time dateTime={n.publishedAt}>{n.dateLabel}</time>
        <span aria-hidden className="lg:hidden">·</span>
        <span>{n.categoryLabel}</span>
      </p>
      <div className="lg:col-span-6">
        <h3 className={`text-lg leading-7 font-medium tracking-normal text-(--color-text) ${font}`}>{n.title}</h3>
        <p className="mt-1 text-sm leading-[22px] text-(--color-text-muted)">{n.excerpt}</p>
      </div>
      <div className="text-[13px] leading-5 text-(--color-text-muted) lg:col-span-2">{n.author && <Author author={n.author} small />}</div>
      <p className="flex items-center gap-2 text-[13px] leading-5 text-(--color-text-muted) lg:col-span-2 lg:justify-end">
        {n.readingMinutes} min de lectura
        <ArrowUpRightIcon aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
      </p>
    </Link>
  );
}

function Author({ author, small }: { author: NonNullable<NewsCard["author"]>; small?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2", small ? "text-[13px]" : "text-sm font-medium text-(--color-text)")}>
      {author.avatar && (
        <span className="relative size-7 shrink-0 overflow-hidden rounded-full">
          <Image src={author.avatar.src} alt="" fill sizes="28px" className="object-cover" />
        </span>
      )}
      {author.name}
    </span>
  );
}
