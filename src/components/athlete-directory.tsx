"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useMemo, useState } from "react";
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
  const visible = useMemo(() => filterAthletes(athletes, sel), [athletes, sel]);
  const counts = useMemo(() => countOptions(athletes, sel, specialtyOptions, categoryOptions), [athletes, sel, specialtyOptions, categoryOptions]);
  const active = sel.specialty !== ALL || sel.category !== ALL;
  const clear = () => setSel(INITIAL);

  const label = (options: FilterOption[], key: string) => options.find((o) => o.id === key)?.label ?? key;
  const meta = (a: Athlete) => `${a.specialties.map((s) => label(specialtyOptions, s)).join(", ")} · ${label(categoryOptions, a.category)}`;

  return (
    <section aria-labelledby={`${id}-t`} className={`bg-(--color-background) ${font}`}>
      <div className="mx-auto w-full max-w-[1400px] px-4 py-24 md:px-6 lg:px-8 lg:py-32">
        <h1 id={`${id}-t`} className={`text-3xl leading-[1.08] font-medium tracking-[-0.025em] text-(--color-text) md:text-4xl lg:text-5xl ${font}`}>
          {title}
        </h1>
        <p className="mt-5 max-w-[672px] text-base leading-relaxed text-(--color-text-muted) lg:text-lg">{description}</p>

        <div className="mt-12 flex flex-col gap-4 lg:mt-16">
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
          <div className="flex min-h-11 flex-wrap items-center gap-x-4 gap-y-1">
            <p aria-live="polite" className="text-sm text-(--color-text-muted)">
              Mostrando {visible.length} de {athletes.length} atletas
            </p>
            {active && <ClearButton onClick={clear} />}
          </div>
        </div>

        {visible.length > 0 ? (
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-12">
            {visible.map((a) => (
              <li key={a.id}>
                <AthleteCard athlete={a} meta={meta(a)} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8 flex flex-col items-start gap-3 rounded-2xl border border-(--color-border) bg-(--color-surface) p-6 sm:p-8">
            <p className="text-lg font-medium text-(--color-text)">No hay atletas con esta combinación.</p>
            <p className="text-sm text-(--color-text-muted)">Prueba con otra especialidad o categoría.</p>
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
    <div role="group" aria-labelledby={id} className="flex flex-col gap-2 md:flex-row md:items-center md:gap-4">
      <span id={id} className="text-sm font-medium text-(--color-text) md:w-28 md:shrink-0">
        {label}
      </span>
      {/* En móvil el grupo se desliza dentro de sí mismo; la página no se ensancha. El padding deja ver el foco. */}
      <div className="-mx-4 overflow-x-auto px-4 py-1 [scrollbar-width:none] md:mx-0 md:px-0">
        <div className="flex w-max gap-2 md:w-auto md:flex-wrap">
          {options.map((o) => {
            const on = o.id === selected;
            return (
              <button
                key={o.id}
                type="button"
                aria-pressed={on}
                onClick={() => onSelect(o.id)}
                className={cn(
                  "inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm leading-5 font-medium whitespace-nowrap transition-colors duration-200 motion-reduce:transition-none",
                  on
                    ? "border-(--color-primary) bg-(--color-primary) text-(--color-on-primary) hover:border-(--color-primary-hover) hover:bg-(--color-primary-hover)"
                    : "border-(--color-control-border) bg-(--color-surface) text-(--color-text) hover:bg-(--color-highlight)",
                )}
              >
                {o.label}
                <span className={on ? "text-(--color-on-primary)" : "text-(--color-text-muted)"}>{counts[o.id] ?? 0}</span>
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
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-(--color-highlight)">
        {a.imageSrc ? (
          <Image src={a.imageSrc} alt={a.imageAlt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover object-[50%_20%]" />
        ) : (
          <span aria-hidden className="absolute inset-0 flex items-center justify-center text-4xl font-medium tracking-[-0.025em] text-(--color-text) sm:text-5xl">
            {initials(a.name)}
          </span>
        )}
      </div>
      <h2 className={`mt-4 text-lg leading-7 font-medium tracking-normal text-(--color-text) ${font}`}>{a.name}</h2>
      {/* Con hover: ambas líneas en la misma celda y crossfade. Sin hover (táctil): el objetivo va debajo, siempre visible. */}
      <div className="mt-1 grid text-sm leading-5">
        <p
          className={cn(
            "text-(--color-text-muted) transition-opacity duration-300 motion-reduce:transition-none [@media(hover:hover)]:col-start-1 [@media(hover:hover)]:row-start-1",
            a.currentGoal && "[@media(hover:hover)]:group-hover:opacity-0 [@media(hover:hover)]:group-focus-visible:opacity-0",
          )}
        >
          {meta}
        </p>
        {a.currentGoal && (
          <p className="mt-1 flex gap-2 text-(--color-text) transition-opacity duration-300 motion-reduce:transition-none [@media(hover:hover)]:col-start-1 [@media(hover:hover)]:row-start-1 [@media(hover:hover)]:mt-0 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:opacity-100">
            <span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-full bg-(--color-primary)" />
            <span>{a.currentGoal}</span>
          </p>
        )}
      </div>
    </>
  );

  // Solo hay enlace si existe un perfil real; si no, tarjeta estática sin cursor de enlace.
  return a.profileUrl ? (
    <Link href={a.profileUrl} className="group block rounded-2xl">
      {body}
    </Link>
  ) : (
    <div className="group">{body}</div>
  );
}
