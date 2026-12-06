"use client";

import { useId, useState } from "react";
import { ChevronDownIcon } from "lucide-react";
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
      <ol className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-6">
        {steps.map((s, i) => (
          <li key={s.title} className="border-t border-(--color-border) pt-5">
            <span aria-hidden className="text-3xl leading-none font-medium tracking-[-0.025em] text-(--color-primary) tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className={`mt-3 text-lg leading-7 font-medium tracking-normal text-(--color-text) ${font}`}>
              <span className="sr-only">Paso {i + 1}: </span>
              {s.title}
            </h3>
            <p className="mt-2 text-base leading-relaxed text-(--color-text-muted)">{s.description}</p>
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
  const card = "rounded-xl border border-(--color-border) bg-(--color-surface) p-5";
  const h3 = `text-lg leading-7 font-medium tracking-normal text-(--color-text) ${font}`;
  const blocks = [
    requirements.length > 0 && (
      <div key="req" className={card}>
        <h3 className={h3}>Qué necesitas</h3>
        <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 text-base text-(--color-text-muted)">
          {requirements.map((r) => <li key={r}>{r}</li>)}
        </ul>
      </div>
    ),
    schedule.length > 0 && (
      <div key="sched" className={card}>
        <h3 className={h3}>Cuándo entrenamos</h3>
        <dl className="mt-2 flex flex-col gap-3">
          {schedule.map((s) => (
            <div key={s.days + s.time}>
              <dt className="text-base font-medium text-(--color-text)">{s.days}</dt>
              <dd className="text-sm text-(--color-text-muted)">
                {s.time} h · {s.place}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    ),
    places.length > 0 && (
      <div key="places" className={card}>
        <h3 className={h3}>Dónde nos encontramos</h3>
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
  const cols = blocks.length === 3 ? "md:grid-cols-3" : blocks.length === 2 ? "md:grid-cols-2" : "";
  return (
    <section aria-labelledby="requisitos-horarios" className={font}>
      <h2 id="requisitos-horarios" className={h2}>
        Requisitos, horarios y lugares
      </h2>
      {!requirements.length && (
        <p className="mt-4 text-base text-(--color-text-muted)">Para conocer los requisitos de incorporación, consulta con el club.</p>
      )}
      {blocks.length > 0 && <div className={cn("mt-5 grid grid-cols-1 gap-4", cols)}>{blocks}</div>}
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
    <section aria-labelledby="preguntas" className={`mx-auto w-full max-w-[720px] ${font}`}>
      <h2 id="preguntas" className={cn(h2, "text-center")}>
        {title}
      </h2>
      <ul className="mt-5 divide-y divide-(--color-border) border-y border-(--color-border)">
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
