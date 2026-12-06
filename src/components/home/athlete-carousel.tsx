"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Photo } from "@/components/photo";
import type { Image } from "@/lib/data/types";

export type CarouselAthlete = { slug: string; name: string; href: string; photo?: Image; specialty: string; category: string };

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Carrusel de atletas: lista HTML con scroll nativo (swipe opcional), botones Anterior/Siguiente y flechas del teclado.
 * Sin autoplay ni rueda. La curvatura cóncava (unos pocos grados) es solo decorativa y se omite con movimiento reducido.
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
        if (reducedMotion()) return;
        const box = list.getBoundingClientRect();
        const mid = box.left + box.width / 2;
        for (const li of list.children as HTMLCollectionOf<HTMLElement>) {
          const r = li.getBoundingClientRect();
          const d = Math.max(-1, Math.min(1, (r.left + r.width / 2 - mid) / (box.width / 2)));
          li.style.transform = `rotateY(${(-d * 3).toFixed(2)}deg)`;
        }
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
    <div role="region" aria-roledescription="carrusel" aria-label={label}>
      <ul
        ref={ref}
        onKeyDown={(e) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          go(e.key === "ArrowRight" ? 1 : -1);
        }}
        // Padding vertical para que el foco y la curvatura no se recorten por el overflow.
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 py-3 [perspective:1400px] [scrollbar-width:none] md:-mx-8 md:scroll-px-8 md:px-8"
      >
        {athletes.map((a) => (
          <li key={a.slug} className="w-[72%] shrink-0 snap-start sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)]">
            <Link href={a.href} className="group block rounded-2xl">
              <span className="relative block aspect-[4/5] overflow-hidden rounded-2xl bg-(--color-highlight)">
                <Photo image={a.photo} sizes="(min-width: 1024px) 280px, (min-width: 640px) 31vw, 72vw" label="Foto pendiente" />
              </span>
              <span className="mt-3 block text-lg leading-snug font-medium text-(--color-text) group-hover:text-(--color-link-hover) group-hover:underline group-hover:underline-offset-[0.2em]">
                {a.name}
              </span>
              <span className="mt-0.5 block text-sm text-(--color-text-muted)">
                {a.specialty} · {a.category}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {/* aria-disabled, no disabled: el foco no se pierde al llegar al extremo. invisible (no display:none) si todo cabe: conserva la altura y evita saltos. */}
      <div className={`mt-4 flex justify-end gap-3 ${edges.fits ? "invisible" : ""}`}>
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
