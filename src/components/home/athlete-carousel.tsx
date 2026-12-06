"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Photo } from "@/components/photo";
import { initials } from "@/lib/format";
import type { Image } from "@/lib/data/types";

export type CarouselAthlete = { slug: string; name: string; href: string; photo?: Image; specialty: string; category: string };

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Carrusel de atletas: lista HTML con scroll nativo (swipe opcional), botones Anterior/Siguiente y flechas del teclado.
 * En móvil muestra una cuadrícula de dos columnas; en escritorio, scroll con controles y sin autoplay.
 */
export function AthleteCarousel({ athletes, label }: { athletes: CarouselAthlete[]; label: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false, fits: false });

  useEffect(() => {
    const list = ref.current!;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = list.scrollWidth - list.clientWidth;
        setEdges({ start: list.scrollLeft <= 1, end: list.scrollLeft >= max - 1, fits: max <= 1 });
      });
    };
    update();
    list.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(list);
    return () => {
      cancelAnimationFrame(frame);
      list.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const list = ref.current!;
    const step = (list.firstElementChild as HTMLElement | null)?.offsetWidth ?? list.clientWidth;
    list.scrollBy({ left: dir * (step + 16), behavior: reducedMotion() ? "auto" : "smooth" });
  };

  const btn =
    "inline-flex size-11 items-center justify-center rounded-full border border-(--color-control-border) bg-(--color-surface) text-(--color-text) transition-colors duration-200 hover:bg-(--color-highlight) aria-disabled:cursor-default aria-disabled:border-(--color-border) aria-disabled:bg-transparent aria-disabled:text-(--color-text-muted)";

  return (
    <div role="region" aria-label={label}>
      <ul
        ref={ref}
        onKeyDown={(e) => {
          if (getComputedStyle(e.currentTarget).display !== "flex") return;
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          go(e.key === "ArrowRight" ? 1 : -1);
        }}
        className="grid grid-cols-2 gap-3 py-2 md:-mx-8 md:flex md:snap-x md:snap-mandatory md:scroll-px-8 md:gap-4 md:overflow-x-auto md:px-8 md:py-3 md:[scrollbar-width:none]"
      >
        {athletes.map((a) => (
          <li key={a.slug} className="min-w-0 shrink-0 snap-start md:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)]">
            <Link href={a.href} className="group flex h-full min-w-0 flex-col rounded-2xl border border-(--color-border) bg-(--color-surface)">
              <span className="relative block aspect-[4/5] shrink-0 overflow-hidden rounded-t-2xl bg-(--color-highlight)">
                {a.photo ? <Photo image={a.photo} sizes="(min-width: 1024px) 280px, (min-width: 768px) 31vw, 50vw" /> : <span aria-hidden className="absolute inset-0 flex items-center justify-center text-3xl font-medium text-petroleum">{initials(a.name)}</span>}
              </span>
              <span className="block px-3 pt-3 text-base leading-snug font-semibold text-(--color-text) [overflow-wrap:anywhere] group-hover:text-(--color-link-hover) group-hover:underline group-hover:underline-offset-[0.2em]">
                {a.name}
              </span>
              <span className="mt-1 block px-3 pb-3 text-xs leading-relaxed text-(--color-text-muted)">
                {a.specialty} · {a.category}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {/* aria-disabled, no disabled: el foco no se pierde al llegar al extremo. invisible (no display:none) si todo cabe: conserva la altura y evita saltos. */}
      <div className={`mt-4 hidden justify-end gap-3 md:flex ${edges.fits ? "invisible" : ""}`}>
        <button type="button" onClick={() => go(-1)} aria-disabled={edges.start} aria-label="Anterior" className={btn}>
          <ChevronLeftIcon aria-hidden className="size-5" />
        </button>
        <button type="button" onClick={() => go(1)} aria-disabled={edges.end} aria-label="Siguiente" className={btn}>
          <ChevronRightIcon aria-hidden className="size-5" />
        </button>
      </div>
    </div>
  );
}
