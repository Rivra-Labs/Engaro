"use client";

import { useId, useState } from "react";
import { ChevronDownIcon, Clock3Icon, MapPinIcon, ClipboardListIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const font = "[font-family:ui-sans-serif,system-ui,sans-serif]";
const h2 = `text-2xl leading-tight font-medium tracking-[-0.02em] text-(--color-text) lg:text-3xl ${font}`;

/** Pasos numerados para integrarse (How It Works 5). */
export function JoinSteps({ title, steps }: { title: string; steps: { title: string; description: string }[] }) {
  return (
    <section aria-labelledby="como-integrarse" className={font}>
      <h2 id="como-integrarse" className={h2}>
        {title}
      </h2>
      <ol className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-8">
        {steps.map((s, i) => (
          <li key={s.title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-x-4 md:block md:border-t md:border-(--color-border) md:pt-5">
            <span aria-hidden className="flex size-10 items-center justify-center rounded-full bg-(--color-highlight) text-sm font-semibold text-(--color-link) tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className={`text-base leading-6 font-semibold tracking-normal text-(--color-text) md:mt-3 ${font}`}>
                <span className="sr-only">Paso {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-(--color-text-muted)">{s.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export type ScheduleItem = { days: string; time: string; place: string };

/**
 * Requisitos, horarios y lugares. Solo datos configurados: sin requisitos se muestra una nota breve en vez de
 * una tarjeta vacía, y un bloque sin datos no reserva columna.
 */
export function JoinInfo({ requirements, schedule, places }: { requirements: string[]; schedule: ScheduleItem[]; places: { name: string; address?: string }[] }) {
  const card = "min-w-0 border-t border-(--color-border) py-5 first:border-t-0 first:pt-0 last:pb-0";
  const h3 = `flex items-center gap-2.5 text-base leading-7 font-semibold tracking-normal text-(--color-text) ${font}`;
  const blocks = [
    requirements.length > 0 && (
      <div key="req" className={card}>
        <h3 className={h3}><ClipboardListIcon aria-hidden className="size-5 shrink-0 text-(--color-link)" />Qué necesitas</h3>
        <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 text-base text-(--color-text-muted)">
          {requirements.map((r) => <li key={r}>{r}</li>)}
        </ul>
      </div>
    ),
    schedule.length > 0 && (
      <div key="sched" className={card}>
        <h3 className={h3}><Clock3Icon aria-hidden className="size-5 shrink-0 text-(--color-link)" />Cuándo entrenamos</h3>
        <dl className="mt-4 flex flex-col gap-4">
          {schedule.map((s) => (
            <div key={s.days + s.time} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1">
              <dt className="text-sm leading-6 font-medium text-(--color-text)">{s.days}</dt>
              <dd className="row-span-2 rounded-lg bg-(--color-highlight) px-2.5 py-1.5 text-sm font-semibold text-(--color-link) tabular-nums">
                {s.time} h
              </dd>
              <dd className="col-start-1 text-sm leading-relaxed text-(--color-text-muted)">{s.place}</dd>
            </div>
          ))}
        </dl>
      </div>
    ),
    places.length > 0 && (
      <div key="places" className={card}>
        <h3 className={h3}><MapPinIcon aria-hidden className="size-5 shrink-0 text-(--color-link)" />Dónde nos encontramos</h3>
        <ul className="mt-2 flex flex-col gap-3">
          {places.map((p) => (
            <li key={p.name}>
              <span className="block text-base font-medium text-(--color-text)">{p.name}</span>
              <span className="block text-sm text-(--color-text-muted)">{p.address ?? "Dirección por confirmar"}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
  ].filter(Boolean);
  return (
    <section aria-labelledby="requisitos-horarios" className={`min-w-0 ${font}`}>
      <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-(--color-link) uppercase">Antes de empezar</p>
      <h2 id="requisitos-horarios" className={h2}>
        Conoce dónde empieza todo.
      </h2>
      <p className="mt-3 text-base leading-relaxed text-(--color-text-muted)">Revisa los horarios y puntos de encuentro para conocer cómo entrenamos.</p>
      {blocks.length > 0 && <div className="mt-5 rounded-2xl border border-(--color-border) bg-(--color-surface) p-5 sm:p-6">{blocks}</div>}
      {!requirements.length && <p className="mt-4 text-sm leading-relaxed text-(--color-text-muted)">Para conocer los requisitos de incorporación, consulta con el club.</p>}
    </section>
  );
}

/** Acordeón centrado (FAQ 4) con botones accesibles. */
export function JoinFaq({ title, items }: { title: string; items: { question: string; answer: string }[] }) {
  const id = useId();
  const [open, setOpen] = useState<Set<number>>(() => new Set());
  if (!items.length) return null;
  const toggle = (i: number) => setOpen((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  return (
    <section aria-labelledby="preguntas" className={`w-full border-t border-(--color-border) pt-8 lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-10 ${font}`}>
      <div>
        <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-(--color-link) uppercase">Resolvemos tus dudas</p>
        <h2 id="preguntas" className={h2}>
          {title}
        </h2>
      </div>
      <ul className="mt-5 min-w-0 divide-y divide-(--color-border) border-y border-(--color-border) lg:mt-0">
        {items.map((it, i) => {
          const isOpen = open.has(i);
          return (
            <li key={it.question}>
              <h3 className="[font-family:inherit] text-base font-medium tracking-normal">
                <button
                  type="button"
                  id={`${id}-q${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`${id}-a${i}`}
                  onClick={() => toggle(i)}
                  className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left text-(--color-text)"
                >
                  {it.question}
                  <ChevronDownIcon aria-hidden className={cn("size-5 shrink-0 text-(--color-text-muted) transition-transform duration-200 motion-reduce:transition-none", isOpen && "rotate-180")} />
                </button>
              </h3>
              <div id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} hidden={!isOpen} className="pb-5 text-base leading-relaxed text-(--color-text-muted)">
                {it.answer}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
