"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { Photo } from "@/components/photo";
import type { Image } from "@/lib/data/types";

type Milestone = { year: number; title: string; description?: string; photo?: Image };

/** Regla de años como pestañas; el hito y su foto cambian con un fundido. */
export function MilestoneTimeline({ eyebrow, title, milestones }: { eyebrow: string; title: string; milestones: Milestone[] }) {
  const [active, setActive] = useState(milestones.length - 1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const rule = useRef<HTMLDivElement>(null);
  const id = useId();

  // Centra el año activo en la regla deslizable (móvil). Mueve solo la regla, nunca la página.
  useEffect(() => {
    const tab = tabs.current[active];
    const el = rule.current;
    if (!tab || !el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: tab.offsetLeft - (el.clientWidth - tab.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }, [active]);

  if (!milestones.length) return null;

  const select = (i: number) => {
    setActive(i);
    tabs.current[i]?.focus({ preventScroll: true });
  };

  // Patrón de pestañas WAI-ARIA: flechas, Inicio y Fin.
  const onKeyDown = (e: KeyboardEvent) => {
    const last = milestones.length - 1;
    const next = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(Math.min(Math.max(next, 0), last));
  };

  return (
    <section aria-labelledby={`${id}-t`} className="bg-card py-12 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <p className="text-sm font-semibold tracking-[0.2em] text-gold-text uppercase">{eyebrow}</p>
        <h2 id={`${id}-t`} className="mt-3 text-4xl text-petroleum sm:text-6xl">
          {title}
        </h2>

        <div ref={rule} className="relative -mx-4 mt-8 overflow-x-auto px-4 sm:mx-0 sm:px-0 [scrollbar-width:none]">
          <div role="tablist" aria-label="Años" onKeyDown={onKeyDown} className="relative flex min-w-max border-b-2 border-border sm:min-w-0">
            {milestones.map((m, i) => (
              <button
                key={m.year}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`${id}-tab-${i}`}
                aria-selected={i === active}
                aria-controls={`${id}-panel-${i}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => select(i)}
                className={cn(
                  "group relative flex min-h-14 min-w-20 flex-1 flex-col items-center justify-end pb-3 font-heading text-2xl tracking-wide transition-colors duration-300 motion-reduce:transition-none sm:text-3xl",
                  i === active ? "text-petroleum" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {m.year}
                {/* Marca de la regla: crece y se pinta en el año activo. */}
                <span
                  aria-hidden
                  className={cn(
                    "absolute -bottom-0.5 left-1/2 w-0.5 -translate-x-1/2 transition-all duration-300 motion-reduce:transition-none",
                    i === active ? "h-4 w-1 bg-primary" : "h-2 bg-input",
                  )}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid">
          {milestones.map((m, i) => (
            <div
              key={m.year}
              role="tabpanel"
              id={`${id}-panel-${i}`}
              aria-labelledby={`${id}-tab-${i}`}
              inert={i !== active}
              className={cn(
                "col-start-1 row-start-1 grid items-center gap-6 transition-opacity duration-500 motion-reduce:transition-none md:grid-cols-2 md:gap-12",
                i === active ? "opacity-100" : "pointer-events-none opacity-0",
              )}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Photo image={m.photo} sizes="(min-width: 768px) 50vw, 100vw" label={`Foto de ${m.year}`} />
              </div>
              <div>
                <p className="font-heading text-6xl text-gold sm:text-8xl" aria-hidden>
                  {m.year}
                </p>
                <h3 className="mt-2 font-sans text-2xl font-semibold tracking-normal text-foreground sm:text-3xl">{m.title}</h3>
                {m.description && <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{m.description}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
