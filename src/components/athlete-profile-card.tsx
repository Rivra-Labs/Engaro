"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { formatCalendarDate, formatClockTime, initials } from "@/lib/format";
import {
  STATUS_LABEL,
  featuredBests,
  joinLabels,
  sortPersonalBests,
  sortPreparations,
  type PersonalBest,
  type Preparation,
  type PreparationStatus,
} from "@/lib/athlete-profile";

/** Compatible con el Athlete del directorio (mismos id, nombre, imagen, especialidades, categoría y objetivo). */
export type AthleteProfile = {
  id: string;
  name: string;
  imageSrc?: string;
  imageAlt?: string;
  description: string;
  about?: string;
  /** Ids de specialtyOptions. */
  specialties: string[];
  /** Id de categoryOptions. */
  category: string;
  currentGoal?: string;
  personalBests: PersonalBest[];
  preparations: Preparation[];
};

type Option = { id: string; label: string };

type AthleteProfileCardProps = {
  athlete: AthleteProfile;
  specialtyOptions: Option[];
  categoryOptions: Option[];
  headingAs?: "h1" | "h2";
};

const font = "[font-family:ui-sans-serif,system-ui,sans-serif]";
const TABS = ["Perfil", "Marcas", "Preparación"] as const;
const DOT: Record<PreparationStatus, string> = {
  active: "bg-(--color-primary)",
  planned: "bg-(--color-info)",
  completed: "bg-(--color-text-muted)",
};

/** Perfil compacto: avatar, nombre, marcas destacadas y tres pestañas (perfil, marcas, preparación). */
export function AthleteProfileCard({ athlete: a, specialtyOptions, categoryOptions, headingAs: H = "h1" }: AthleteProfileCardProps) {
  const id = useId();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const label = (options: Option[], key: string) => options.find((o) => o.id === key)?.label ?? key;
  const specialtyLabels = a.specialties.map((s) => label(specialtyOptions, s));
  const categoryLabel = label(categoryOptions, a.category);
  const bests = sortPersonalBests(a.personalBests);
  const featured = featuredBests(a.personalBests);
  const preparations = sortPreparations(a.preparations);
  const current = preparations.find((p) => p.status === "active");

  const select = (i: number) => {
    setActive(i);
    tabs.current[i]?.focus();
  };
  // Patrón de pestañas WAI-ARIA: flechas (circulares), Inicio y Fin.
  const onKeyDown = (e: KeyboardEvent) => {
    const n = TABS.length;
    const next = { ArrowRight: (active + 1) % n, ArrowLeft: (active - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next);
  };

  const panels: ReactNode[] = [
    <>
      <Row label="Especialidad">{specialtyLabels.join(" · ")}</Row>
      <Row label="Categoría">{categoryLabel}</Row>
      {a.about && a.about !== a.description && <Row label="Sobre el atleta">{a.about}</Row>}
    </>,
    bests.length ? (
      bests.map((pb) => {
        const details = [
          pb.raceName,
          pb.elevationGainMeters !== undefined && `Desnivel +${pb.elevationGainMeters.toLocaleString("es-MX")} m`,
          pb.achievedAt && formatCalendarDate(pb.achievedAt),
        ].filter(Boolean);
        return (
          <li key={pb.id} className="rounded-2xl bg-(--color-highlight) p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <span className="text-sm font-medium text-(--color-text)">{pb.eventLabel}</span>
              <span className="text-base font-medium text-(--color-text) tabular-nums">{formatClockTime(pb.timeSeconds)}</span>
            </div>
            {details.length > 0 && <p className="mt-1 text-xs leading-5 text-(--color-text-muted)">{details.join(" · ")}</p>}
          </li>
        );
      })
    ) : (
      <Empty>Aún no hay marcas personales registradas.</Empty>
    ),
    preparations.length ? (
      preparations.map((p) => (
        <li key={p.id} className="rounded-2xl bg-(--color-highlight) p-4">
          <p className="text-sm font-medium text-(--color-text)">{p.title}</p>
          <p className="mt-1 text-[13px] leading-5 text-(--color-text-muted)">
            {[p.distanceLabel, p.targetDate && formatCalendarDate(p.targetDate)].filter(Boolean).join(" · ")} ·{" "}
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <span aria-hidden className={cn("size-1.5 rounded-full", DOT[p.status])} />
              {STATUS_LABEL[p.status]}
            </span>
          </p>
          {p.goal && <p className="mt-1 text-[13px] leading-5 text-(--color-text-muted)">Objetivo: {p.goal}</p>}
        </li>
      ))
    ) : (
      <Empty>Sin preparaciones registradas por ahora.</Empty>
    ),
  ];

  return (
    <section aria-labelledby={`${id}-name`} className={`bg-(--color-background) px-4 py-24 lg:px-8 lg:py-32 ${font}`}>
      <article className="mx-auto w-full max-w-[512px] rounded-3xl border border-(--color-border) bg-(--color-surface) p-6 lg:p-8">
        <header className="flex flex-col items-center text-center">
          <div className="relative size-24 overflow-hidden rounded-full border border-(--color-border) bg-(--color-highlight)">
            {a.imageSrc ? (
              <Image src={a.imageSrc} alt={a.imageAlt ?? `Retrato de ${a.name}`} fill sizes="96px" className="object-cover" />
            ) : (
              <span aria-hidden className="absolute inset-0 flex items-center justify-center text-2xl font-medium text-(--color-text)">
                {initials(a.name)}
              </span>
            )}
          </div>
          <H id={`${id}-name`} className={`mt-6 text-3xl leading-9 font-medium tracking-normal text-(--color-text) ${font}`}>
            {a.name}
          </H>
          <p className="mt-1.5 text-sm leading-5 text-(--color-text-muted)">
            {joinLabels(specialtyLabels)} · {categoryLabel}
          </p>
          <p className="mt-4 max-w-[384px] text-sm leading-relaxed text-(--color-text-muted)">{a.description}</p>
          {current && (
            <p className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-(--color-text)">
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-(--color-primary)" />
              Preparando: {current.title}
            </p>
          )}
        </header>

        {featured.length > 0 && (
          <dl
            className={cn(
              "mt-7 grid gap-2 rounded-2xl bg-(--color-highlight) p-4 text-center",
              { 1: "grid-cols-1", 2: "grid-cols-2", 3: "grid-cols-3" }[featured.length],
            )}
          >
            {featured.map((pb) => (
              <div key={pb.id} className="flex min-w-0 flex-col-reverse">
                <dt className="mt-0.5 text-xs leading-4 text-(--color-text-muted)">{pb.eventLabel}</dt>
                <dd className="text-lg leading-7 font-medium text-(--color-text) tabular-nums">{formatClockTime(pb.timeSeconds)}</dd>
              </div>
            ))}
          </dl>
        )}

        <div role="tablist" aria-label="Secciones del perfil" onKeyDown={onKeyDown} className="mt-4 grid grid-cols-3 gap-1 rounded-full bg-(--color-highlight) p-1">
          {TABS.map((t, i) => (
            <button
              key={t}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`${id}-panel-${i}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => select(i)}
              className={cn(
                "min-h-10 rounded-full px-3 py-2 text-sm font-medium transition-colors duration-150 motion-reduce:transition-none",
                i === active
                  ? "bg-(--color-primary) text-(--color-on-primary) hover:bg-(--color-primary-hover)"
                  : "text-(--color-text-muted) hover:text-(--color-text)",
              )}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Paneles apilados en la misma celda: la tarjeta toma la altura del más alto y no salta al cambiar. */}
        <div className="mt-4 grid">
          {panels.map((content, i) => (
            <ul
              key={TABS[i]}
              role="tabpanel"
              id={`${id}-panel-${i}`}
              aria-labelledby={`${id}-tab-${i}`}
              inert={i !== active}
              className={cn(
                "col-start-1 row-start-1 flex flex-col gap-2.5 self-start transition-[opacity,visibility] duration-200 motion-reduce:transition-none",
                i === active ? "visible opacity-100" : "invisible opacity-0",
              )}
            >
              {content}
            </ul>
          ))}
        </div>
      </article>
    </section>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <li className="rounded-2xl bg-(--color-highlight) p-4">
      <p className="text-xs leading-4 text-(--color-text-muted)">{label}</p>
      <p className="mt-1 text-sm leading-5 font-medium text-(--color-text)">{children}</p>
    </li>
  );
}

function Empty({ children }: { children: ReactNode }) {
  return <li className="rounded-2xl bg-(--color-highlight) p-4 text-sm text-(--color-text-muted)">{children}</li>;
}
