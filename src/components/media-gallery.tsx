"use client";

import Image from "next/image";
import { useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, ImageOffIcon, PlayIcon, SlidersHorizontalIcon, XIcon, ZoomInIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  ALL,
  countLabel,
  filterGallery,
  galleryOptions,
  isYouTubeId,
  youTubeEmbed,
  youTubeWatch,
  type GalleryFilter,
  type GalleryItem,
} from "@/lib/gallery";

type MediaGalleryProps = { title: string; description: string; items: GalleryItem[] };

const font = "[font-family:ui-sans-serif,system-ui,sans-serif]";
const INITIAL: GalleryFilter = { event: ALL, season: ALL };
// Dos columnas en móvil, tres en tablet y cuatro en escritorio.
const THUMB_SIZES =
  "(min-width: 1200px) 272px, (min-width: 1024px) calc((100vw - 100px) / 4), (min-width: 768px) calc((100vw - 88px) / 3), calc((100vw - 52px) / 2)";
// Visor del lightbox: hasta 1200 px, con 1 rem de margen a cada lado en pantallas más estrechas.
const VIEWER_SIZES = "(min-width: 1232px) 1200px, calc(100vw - 2rem)";
const iconButton =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-(--color-control-border) bg-(--color-surface) text-(--color-text) transition-colors duration-150 hover:bg-(--color-highlight) aria-disabled:cursor-default aria-disabled:opacity-40 aria-disabled:hover:bg-(--color-surface) motion-reduce:transition-none";

/** Galería: filtros por evento y temporada, mosaico en orden de lectura y lightbox propio sobre el Dialog del proyecto. */
export function MediaGallery({ title, description, items }: MediaGalleryProps) {
  const id = useId();
  const [filter, setFilter] = useState<GalleryFilter>(INITIAL);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filterToggle = useRef<HTMLButtonElement>(null);
  const filterPanel = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [failed, setFailed] = useState<Set<string>>(() => new Set());
  const opener = useRef<HTMLButtonElement | null>(null);
  const resultsRef = useRef<HTMLParagraphElement>(null);

  const options = useMemo(() => galleryOptions(items), [items]);
  const visible = useMemo(() => filterGallery(items, filter), [items, filter]);
  const active = filter.event !== ALL || filter.season !== ALL;
  const activeCount = Number(filter.event !== ALL) + Number(filter.season !== ALL);
  const closeFilters = () => {
    setFiltersOpen(false);
    filterToggle.current?.focus();
  };
  const clearFilters = () => {
    setFilter(INITIAL);
    if (filterPanel.current?.getClientRects().length) filterPanel.current.querySelector<HTMLSelectElement>("select")?.focus();
    else filterToggle.current?.focus();
  };
  const index = activeId ? visible.findIndex((m) => m.id === activeId) : -1;
  const current = index >= 0 ? visible[index] : undefined;

  const markFailed = (mid: string) => setFailed((s) => (s.has(mid) ? s : new Set(s).add(mid)));
  const go = (delta: number) => {
    const next = visible[index + delta];
    if (next) setActiveId(next.id);
  };
  // Flechas solo dentro del visor y nunca sobre controles que las usan (selects, campos, deslizadores).
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const t = e.target as HTMLElement;
    if (t.closest("input, select, textarea, iframe, [role=slider], [contenteditable=true]")) return;
    e.preventDefault();
    go(e.key === "ArrowLeft" ? -1 : 1);
  };

  return (
    <section aria-labelledby={`${id}-t`} className={`bg-(--color-background) ${font}`}>
      <div className="mx-auto w-full max-w-[1200px] px-5 pt-8 pb-12 md:px-8 lg:pt-12 lg:pb-16">
        <header className="border-b border-(--color-border) pb-6 md:pb-8">
        <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-(--color-link) uppercase">Galería · Nuestra historia en imágenes</p>
        <h1 id={`${id}-t`} className={`max-w-[800px] text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.035em] text-balance text-(--color-text) ${font}`}>
          {title}
        </h1>
        <p className="mt-4 max-w-[600px] text-base leading-relaxed text-(--color-text-muted)">{description}</p>
        </header>

        {items.length === 0 ? (
          <p className="mt-12 rounded-2xl border border-(--color-border) bg-(--color-surface) p-6 text-(--color-text)">Todavía no hay fotos o videos publicados.</p>
        ) : (
          <>
            <div className="mt-3 flex min-h-11 items-center justify-between gap-3 md:mt-5">
              <p ref={resultsRef} tabIndex={-1} role="status" aria-live="polite" aria-atomic="true" className="text-sm text-(--color-text-muted)">{countLabel(visible.length)}</p>
              <button ref={filterToggle} type="button" aria-expanded={filtersOpen} aria-controls={`${id}-filtros`} onClick={() => setFiltersOpen((open) => !open)} className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg px-2 text-sm font-medium text-(--color-link) hover:bg-(--color-highlight) md:hidden">
                {filtersOpen ? <XIcon aria-hidden className="size-4" /> : <SlidersHorizontalIcon aria-hidden className="size-4" />}
                {filtersOpen ? "Cerrar filtros" : "Filtros"}
                {activeCount > 0 && <span aria-label={`${activeCount} filtros activos`} className="flex size-5 items-center justify-center rounded-full bg-(--color-highlight) text-xs font-semibold">{activeCount}</span>}
              </button>
              {active && <div className="hidden md:block"><ClearButton onClick={clearFilters} /></div>}
            </div>
            <div id={`${id}-filtros`} ref={filterPanel} onKeyDown={(e) => {
              if (e.key === "Escape" && filterToggle.current?.getClientRects().length) { e.preventDefault(); closeFilters(); }
            }} className={cn("mt-3 min-w-0 flex-wrap items-end gap-4 rounded-2xl border border-(--color-border) bg-(--color-surface) p-4 md:flex", filtersOpen ? "flex" : "hidden")}>
              <FilterSelect
                id={`${id}-evento`}
                label="Evento"
                allLabel="Todos los eventos"
                value={filter.event}
                options={options.events}
                onChange={(event) => setFilter((f) => ({ ...f, event }))}
              />
              <FilterSelect
                id={`${id}-temporada`}
                label="Temporada"
                allLabel="Todas las temporadas"
                value={filter.season}
                options={options.seasons}
                onChange={(season) => setFilter((f) => ({ ...f, season }))}
              />
              <div className="flex w-full flex-wrap items-center justify-between gap-3 border-t border-(--color-border) pt-3 md:hidden">
                {active && <ClearButton onClick={clearFilters} />}
                <button type="button" onClick={closeFilters} className="min-h-11 flex-1 rounded-full bg-(--color-primary-hover) px-4 py-2 text-sm font-semibold text-(--color-on-primary)">Ver galería</button>
              </div>
            </div>

            {visible.length > 0 ? (
              <ul aria-label="Fotos y videos del club" className="mt-4 grid grid-cols-2 items-start gap-x-3 gap-y-5 md:grid-cols-3 lg:grid-cols-4">
                {visible.map((m, i) => (
                  <li key={m.id} className="min-w-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        opener.current = e.currentTarget;
                        setActiveId(m.id);
                      }}
                      className="group flex w-full min-w-0 flex-col rounded-xl text-left"
                    >
                      <span
                        className="relative block aspect-square w-full overflow-hidden rounded-xl bg-(--color-highlight)"
                      >
                        {failed.has(m.id) ? (
                          <MediaError />
                        ) : (
                          <Image
                            src={m.thumbSrc ?? m.src}
                            alt={m.alt}
                            fill
                            sizes={THUMB_SIZES}
                            loading={i < 2 ? "eager" : "lazy"}
                            onError={() => markFailed(m.id)}
                            className="object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                          />
                        )}
                        <span aria-hidden className="absolute top-2 right-2 flex size-6 items-center justify-center rounded-full bg-white/90 text-petroleum"><ZoomInIcon className="size-3.5" /></span>
                        {m.type === "video" && (
                          <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-(--color-surface) px-2 py-1 text-xs font-medium text-(--color-text)">
                            <PlayIcon aria-hidden className="size-3.5 fill-current" />
                            Video
                          </span>
                        )}
                      </span>
                      <span className="mt-2 block text-xs leading-relaxed text-(--color-text-muted) [overflow-wrap:anywhere]">
                        {m.eventName && <span className="mb-0.5 block text-(--color-text)">{m.eventName}</span>}
                        {m.dateLabel}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-8 flex flex-col items-start gap-3 rounded-2xl border border-(--color-border) bg-(--color-surface) p-6">
                <p className="text-(--color-text)">No hay contenido para estos filtros.</p>
                <ClearButton onClick={clearFilters} />
              </div>
            )}
          </>
        )}
      </div>

      <Dialog open={!!current} onOpenChange={(open) => !open && setActiveId(null)}>
        <DialogContent
          showCloseButton={false}
          onKeyDown={onKeyDown}
          // Al cerrar vuelve a la miniatura que abrió el visor; si ya no existe, al contador de resultados.
          finalFocus={() => (opener.current?.isConnected ? opener.current : resultsRef.current)}
          className={`flex max-h-[calc(100dvh-2rem)] w-full max-w-[calc(100%-2rem)] flex-col gap-0 overflow-y-auto rounded-2xl bg-(--color-surface) p-0 text-(--color-text) ring-(--color-border) sm:max-w-[min(1200px,calc(100%-2rem))] ${font}`}
        >
          {current && (
            <>
              <div className="sticky top-0 z-10 flex shrink-0 flex-wrap items-center justify-between gap-2 bg-(--color-surface) p-3">
                <p className="min-w-0 text-sm text-(--color-text-muted)" aria-hidden>
                  {index + 1} de {visible.length}
                </p>
                <p className="sr-only" aria-live="polite">
                  Elemento {index + 1} de {visible.length}: {current.alt}
                </p>
                <div className="flex max-w-full shrink-0 flex-wrap items-center gap-2">
                <button type="button" onClick={() => go(-1)} aria-disabled={index <= 0} aria-label="Anterior" className={iconButton}>
                  <ChevronLeftIcon aria-hidden className="size-5" />
                </button>
                <button type="button" onClick={() => go(1)} aria-disabled={index >= visible.length - 1} aria-label="Siguiente" className={iconButton}>
                  <ChevronRightIcon aria-hidden className="size-5" />
                </button>
                <DialogClose className={iconButton} aria-label="Cerrar">
                  <XIcon aria-hidden className="size-5" />
                </DialogClose>
                </div>
              </div>

              {/* key: al cambiar de elemento se desmonta el visor anterior (y su iframe, que deja de sonar). */}
              <Viewer key={current.id} item={current} failed={failed.has(current.id)} onError={() => markFailed(current.id)} />

              <div className="min-w-0 shrink-0 p-4 [overflow-wrap:anywhere]">
                  <DialogTitle className="text-base leading-6 font-medium tracking-normal text-(--color-text) [font-family:ui-sans-serif,system-ui,sans-serif]!">{current.alt}</DialogTitle>
                  <p className="mt-1 text-[13px] leading-5 text-(--color-text-muted)">
                    {[current.eventName, current.dateLabel, current.credit && `Crédito: ${current.credit}`].filter(Boolean).join(" · ")}
                  </p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function Viewer({ item, failed, onError }: { item: GalleryItem; failed: boolean; onError: () => void }) {
  const [playing, setPlaying] = useState(false);
  const validVideo = item.type === "video" && isYouTubeId(item.videoId);

  if (item.type === "video" && playing && validVideo) {
    return (
      <div className="px-3 sm:px-4">
        <div className="aspect-video w-full overflow-hidden rounded-xl bg-(--color-highlight)">
          <iframe
            src={youTubeEmbed(item.videoId)}
            title={`Video: ${item.alt}`}
            className="size-full"
            allow="encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>
        {/* El iframe no avisa si el video falla: siempre ofrecemos el original. */}
        <p className="mt-2 text-[13px] text-(--color-text-muted)">
          ¿No se reproduce?{" "}
          <a href={youTubeWatch(item.videoId)} target="_blank" rel="noopener noreferrer" className="text-(--color-link) underline underline-offset-[0.2em] hover:text-(--color-link-hover)">
            Ver en YouTube<span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        </p>
      </div>
    );
  }

  return (
    <div className="shrink-0 px-3 sm:px-4">
      <div style={{ aspectRatio: `${item.width} / ${item.height}` }} className="relative max-h-[60dvh] min-h-32 w-full overflow-hidden rounded-xl bg-(--color-highlight)">
        {failed ? (
          <MediaError />
        ) : (
          <Image src={item.src} alt="" fill sizes={VIEWER_SIZES} onError={onError} className="object-contain" />
        )}
        {item.type === "video" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center">
            {validVideo ? (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-(--color-primary) px-6 text-sm font-medium text-(--color-on-primary) transition-colors duration-150 hover:bg-(--color-primary-hover) active:bg-(--color-primary-active) motion-reduce:transition-none"
              >
                <PlayIcon aria-hidden className="size-4 fill-current" />
                Cargar video
              </button>
            ) : (
              <p className="rounded-xl bg-(--color-surface) px-4 py-2 text-sm text-(--color-error)">Este video no está disponible.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function MediaError() {
  return (
    <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center text-sm text-(--color-text-muted)">
      <ImageOffIcon aria-hidden className="size-6" />
      No se pudo cargar la imagen.
    </span>
  );
}

function FilterSelect({
  id,
  label,
  allLabel,
  value,
  options,
  onChange,
}: {
  id: string;
  label: string;
  allLabel: string;
  value: string;
  options: { id: string; label: string }[];
  onChange: (v: string) => void;
}) {
  const on = value !== ALL;
  return (
    <div className="flex w-full min-w-0 flex-col gap-2 md:w-auto md:min-w-0 md:flex-1">
      <label htmlFor={id} className="px-1 text-xs font-medium text-(--color-text-muted)">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            "h-12 w-full min-w-0 appearance-none rounded-xl border bg-(--color-surface) pr-10 pl-4 text-base font-medium text-(--color-text) transition-colors duration-150 motion-reduce:transition-none",
            on ? "border-(--color-primary) bg-(--color-highlight)" : "border-(--color-control-border)",
          )}
        >
          <option value={ALL}>{allLabel}</option>
          {options.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon aria-hidden className={cn("pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2", on ? "text-(--color-primary)" : "text-(--color-text-muted)")} />
      </div>
    </div>
  );
}

function ClearButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="min-h-11 text-sm font-medium text-(--color-link) underline underline-offset-[0.2em] hover:text-(--color-link-hover)">
      Limpiar filtros
    </button>
  );
}
