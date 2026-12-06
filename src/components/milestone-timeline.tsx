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
    <section aria-labelledby={`${id}-t`} className="bg-card py-10 [font-family:ui-sans-serif,system-ui,sans-serif] md:py-16">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <p className="text-xs font-semibold tracking-[0.16em] text-link uppercase">{eyebrow}</p>
        <h2 id={`${id}-t`} className="mt-2 text-3xl font-semibold tracking-tight text-petroleum [font-family:inherit] md:text-4xl">
          {title}
        </h2>

        <div ref={rule} className="relative mt-5 overflow-x-auto p-1 [scrollbar-width:thin]">
          <div role="tablist" aria-label="Años" onKeyDown={onKeyDown} className="relative flex min-w-0 gap-1 rounded-xl bg-background p-1">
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
                  "relative flex min-h-11 min-w-11 flex-1 items-center justify-center rounded-lg px-1 py-2 text-sm font-semibold transition-colors duration-150 motion-reduce:transition-none sm:text-base",
                  i === active ? "bg-petroleum text-white underline underline-offset-4" : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {m.year}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid">
          {milestones.map((m, i) => (
            <div
              key={m.year}
              role="tabpanel"
              id={`${id}-panel-${i}`}
              aria-labelledby={`${id}-tab-${i}`}
              aria-hidden={i !== active}
              tabIndex={i === active ? 0 : -1}
              inert={i !== active}
              className={cn(
                "col-start-1 row-start-1 grid min-w-0 items-center gap-5 rounded-2xl border border-border p-5 transition-opacity duration-200 motion-reduce:transition-none sm:p-7",
                m.photo && "md:grid-cols-2 md:gap-8",
                i === active ? "opacity-100" : "pointer-events-none opacity-0",
              )}
            >
              {m.photo && <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Photo image={m.photo} sizes="(min-width: 768px) 50vw, 100vw" label={`Foto de ${m.year}`} />
              </div>}
              <div>
                <p className="text-sm font-semibold text-link" aria-hidden>
                  {m.year}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground [font-family:inherit] sm:text-2xl">{m.title}</h3>
                {m.description && <p className="mt-3 max-w-prose text-base leading-relaxed text-muted-foreground">{m.description}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
