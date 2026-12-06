"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useMemo, useRef, useState } from "react";
import { ArrowUpRightIcon, CheckIcon, SlidersHorizontalIcon, UsersIcon, XIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { initials } from "@/lib/format";
import { ALL, countOptions, filterAthletes, type FilterOption, type Selection } from "@/lib/athlete-filter";

export type Athlete = {
  id: string;
  name: string;
  imageSrc?: string;
  imageAlt: string;
  /** Ids de specialtyOptions. */
  specialties: string[];
  /** Id de categoryOptions. */
  category: string;
  currentGoal?: string;
  profileUrl?: string;
};

type AthleteDirectoryProps = {
  athletes: Athlete[];
  title: string;
  description: string;
  /** La primera opción debe tener id "all" (Todas). */
  specialtyOptions: FilterOption[];
  categoryOptions: FilterOption[];
  specialtyLabel?: string;
  categoryLabel?: string;
};

const font = "[font-family:ui-sans-serif,system-ui,sans-serif]";
const INITIAL: Selection = { specialty: ALL, category: ALL };

/** Directorio de atletas: cabecera, dos grupos de filtros con contadores y cuadrícula de retratos. */
export function AthleteDirectory({
  athletes,
  title,
  description,
  specialtyOptions,
  categoryOptions,
  specialtyLabel = "Especialidad",
  categoryLabel = "Categoría",
}: AthleteDirectoryProps) {
  const id = useId();
  const [sel, setSel] = useState<Selection>(INITIAL);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filters = useRef<HTMLDivElement>(null);
  const filterToggle = useRef<HTMLButtonElement>(null);
  const visible = useMemo(() => filterAthletes(athletes, sel), [athletes, sel]);
  const counts = useMemo(() => countOptions(athletes, sel, specialtyOptions, categoryOptions), [athletes, sel, specialtyOptions, categoryOptions]);
  const active = sel.specialty !== ALL || sel.category !== ALL;
  const activeCount = Number(sel.specialty !== ALL) + Number(sel.category !== ALL);
  const closeFilters = () => {
    setFiltersOpen(false);
    filterToggle.current?.focus();
  };
  const clear = () => {
    setSel(INITIAL);
    // El panel puede estar cerrado cuando se limpia desde el estado vacío.
    if (filters.current?.getClientRects().length) filters.current.querySelector<HTMLButtonElement>("button")?.focus();
    else filterToggle.current?.focus();
  };

  const label = (options: FilterOption[], key: string) => options.find((o) => o.id === key)?.label ?? key;
  const meta = (a: Athlete) => `${a.specialties.map((s) => label(specialtyOptions, s)).join(", ")} · ${label(categoryOptions, a.category)}`;

  return (
    <section aria-labelledby={`${id}-t`} className={`bg-(--color-background) ${font}`}>
      <div className="mx-auto w-full max-w-[1200px] px-5 pt-8 pb-12 md:px-8 lg:pt-12 lg:pb-16">
        <header className="flex flex-col items-start gap-5 border-b border-(--color-border) pb-7 sm:flex-row sm:items-end sm:justify-between lg:pb-9">
          <div className="min-w-0 max-w-[720px]">
            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-(--color-link) uppercase">Nuestro equipo · Atletas</p>
            <h1 id={`${id}-t`} className={`text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.035em] text-balance text-(--color-text) ${font}`}>
              {title}
            </h1>
            <p className="mt-4 max-w-[600px] text-base leading-relaxed text-(--color-text-muted) lg:text-lg">{description}</p>
          </div>
          <p className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-(--color-highlight) px-4 py-2.5 text-sm font-medium text-(--color-link)">
            <UsersIcon aria-hidden className="size-4" />
            {athletes.length} {athletes.length === 1 ? "atleta en el equipo" : "atletas en el equipo"}
          </p>
        </header>

        <div className="mt-3 flex min-h-11 items-center justify-between gap-3 md:mt-5">
          <p role="status" aria-live="polite" aria-atomic="true" className="text-sm text-(--color-text-muted)">
            <span className="md:hidden">{visible.length} {visible.length === 1 ? "atleta" : "atletas"}</span>
            <span className="hidden md:inline">Mostrando <span className="font-semibold text-(--color-text)">{visible.length}</span> de {athletes.length} atletas</span>
          </p>
          <button
            ref={filterToggle}
            type="button"
            aria-expanded={filtersOpen}
            aria-controls={`${id}-filtros`}
            onClick={() => setFiltersOpen((open) => !open)}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg px-2 text-sm font-medium text-(--color-link) hover:bg-(--color-highlight) md:hidden"
          >
            {filtersOpen ? <XIcon aria-hidden className="size-4" /> : <SlidersHorizontalIcon aria-hidden className="size-4" />}
            {filtersOpen ? "Cerrar filtros" : "Filtros"}
            {activeCount > 0 && <span aria-label={`${activeCount} ${activeCount === 1 ? "filtro activo" : "filtros activos"}`} className="flex size-5 items-center justify-center rounded-full bg-(--color-highlight) text-xs font-semibold">{activeCount}</span>}
          </button>
          {active && <div className="hidden md:block"><ClearButton onClick={clear} /></div>}
        </div>
        <div
          id={`${id}-filtros`}
          ref={filters}
          onKeyDown={(event) => {
            if (event.key === "Escape" && filterToggle.current?.getClientRects().length) {
              event.preventDefault();
              closeFilters();
            }
          }}
          className={cn("mt-3 min-w-0 flex-col gap-5 rounded-2xl border border-(--color-border) bg-(--color-surface) p-4 sm:p-6 md:flex", filtersOpen ? "flex" : "hidden")}
        >
          <h2 className={`flex items-center gap-2 text-base font-semibold tracking-normal text-(--color-text) ${font}`}>
            <SlidersHorizontalIcon aria-hidden className="size-4 text-(--color-link)" />
            Encuentra a tu equipo
          </h2>
          <PillGroup
            id={`${id}-esp`}
            label={specialtyLabel}
            options={specialtyOptions}
            counts={counts.specialty}
            selected={sel.specialty}
            onSelect={(specialty) => setSel((s) => ({ ...s, specialty }))}
          />
          <PillGroup
            id={`${id}-cat`}
            label={categoryLabel}
            options={categoryOptions}
            counts={counts.category}
            selected={sel.category}
            onSelect={(category) => setSel((s) => ({ ...s, category }))}
          />
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-(--color-border) pt-4 md:hidden">
            {active && <ClearButton onClick={clear} />}
            <button type="button" onClick={closeFilters} className="min-h-11 flex-1 rounded-full bg-(--color-primary-hover) px-5 py-2 text-sm font-semibold text-(--color-on-primary) hover:bg-(--color-primary-active)">
              Ver {visible.length} {visible.length === 1 ? "atleta" : "atletas"}
            </button>
          </div>
        </div>

        {visible.length > 0 ? (
          <ul aria-label="Atletas del equipo" className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4 md:grid-cols-3 md:gap-5 lg:grid-cols-4 lg:gap-y-8">
            {visible.map((a) => (
              <li key={a.id} className="min-w-0">
                <AthleteCard athlete={a} meta={meta(a)} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-5 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-(--color-control-border) bg-(--color-surface) px-5 py-10 text-center sm:p-12">
            <UsersIcon aria-hidden className="mb-1 size-8 text-(--color-link)" />
            <p className="text-lg font-semibold text-(--color-text)">No hay atletas con esta combinación.</p>
            <p className="max-w-sm text-base leading-relaxed text-(--color-text-muted)">Prueba con otra especialidad o categoría, o limpia los filtros para ver al equipo completo.</p>
            <ClearButton onClick={clear} />
          </div>
        )}
      </div>
    </section>
  );
}

function PillGroup({
  id,
  label,
  options,
  counts,
  selected,
  onSelect,
}: {
  id: string;
  label: string;
  options: FilterOption[];
  counts: Record<string, number>;
  selected: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div role="group" aria-labelledby={id} className="flex min-w-0 flex-col gap-2 md:flex-row md:items-start md:gap-4">
      <span id={id} className="text-sm font-medium text-(--color-text) md:w-24 md:shrink-0 md:pt-3">
        {label}
      </span>
      {/* Todas las opciones quedan visibles; el foco no se recorta en un contenedor con scroll. */}
      <div className="min-w-0">
        <div className="flex flex-wrap gap-2">
          {options.map((o) => {
            const on = o.id === selected;
            return (
              <button
                key={o.id}
                type="button"
                aria-pressed={on}
                onClick={() => onSelect(o.id)}
                className={cn(
                  "inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-full border px-3 py-2.5 text-sm leading-5 font-medium transition-colors duration-150 motion-reduce:transition-none",
                  on
                    ? "border-(--color-primary-hover) bg-(--color-primary-hover) text-(--color-on-primary) hover:bg-(--color-primary-active)"
                    : "border-(--color-control-border) bg-(--color-surface) text-(--color-text) hover:bg-(--color-highlight)",
                )}
              >
                {on && <CheckIcon aria-hidden className="size-3.5 shrink-0" />}
                <span className="min-w-0 [overflow-wrap:anywhere]">{o.label}</span>
                <span className={cn("flex min-w-5 shrink-0 items-center justify-center rounded-full px-1 text-xs tabular-nums", on ? "bg-white/15 text-(--color-on-primary)" : "bg-(--color-background) text-(--color-text-muted)")}>{counts[o.id] ?? 0}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ClearButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="min-h-11 text-sm font-medium text-(--color-link) underline underline-offset-[0.2em] hover:text-(--color-link-hover)"
    >
      Limpiar filtros
    </button>
  );
}

function AthleteCard({ athlete: a, meta }: { athlete: Athlete; meta: string }) {

  const body = (
    <>
      <div className="relative aspect-[4/5] shrink-0 overflow-hidden rounded-t-2xl bg-(--color-highlight)">
        {a.imageSrc ? (
          <Image src={a.imageSrc} alt={a.imageAlt} fill sizes="(min-width: 1200px) 268px, (min-width: 1024px) calc((100vw - 124px) / 4), (min-width: 768px) calc((100vw - 104px) / 3), calc((100vw - 52px) / 2)" className="object-cover object-[50%_20%]" />
        ) : (
          <span aria-hidden className="absolute inset-0 flex items-center justify-center text-4xl font-medium tracking-[-0.025em] text-(--color-text) sm:text-5xl">
            {initials(a.name)}
          </span>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-4">
        <h2 className={`text-base leading-6 font-semibold tracking-normal text-(--color-text) [overflow-wrap:anywhere] sm:text-lg sm:leading-7 ${font}`}>{a.name}</h2>
        <p className="mt-1 text-xs leading-relaxed text-(--color-text-muted) sm:text-sm">{meta}</p>
        {a.currentGoal && (
          <p className="mt-3 border-l-2 border-(--color-primary) pl-2 text-xs leading-relaxed text-(--color-text) [overflow-wrap:anywhere] sm:pl-3 sm:text-sm">
            <span className="block text-xs font-semibold text-(--color-link)">Próximo objetivo</span>
            {a.currentGoal}
          </p>
        )}
        {a.profileUrl && <span className="mt-auto flex min-h-11 items-center justify-between gap-3 pt-3 text-sm font-semibold text-(--color-link) group-hover:underline group-focus-visible:underline">Ver perfil<span className="sr-only"> de {a.name}</span><ArrowUpRightIcon aria-hidden className="size-4 shrink-0" /></span>}
      </div>
    </>
  );

  // Solo hay enlace si existe un perfil real; si no, tarjeta estática sin cursor de enlace.
  return a.profileUrl ? (
    <Link href={a.profileUrl} className="group flex h-full min-w-0 flex-col rounded-2xl border border-(--color-border) bg-(--color-surface) transition-colors hover:border-(--color-primary) motion-reduce:transition-none">
      {body}
    </Link>
  ) : (
    <div className="flex h-full min-w-0 flex-col rounded-2xl border border-(--color-border) bg-(--color-surface)">{body}</div>
  );
}
