"use client";

import Image from "next/image";
import { useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, ImageOffIcon, PlayIcon, XIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  ALL,
  countLabel,
  filterGallery,
  galleryOptions,
  isYouTubeId,
  rowSpan,
  youTubeEmbed,
  youTubeWatch,
  type GalleryFilter,
  type GalleryItem,
} from "@/lib/gallery";

type MediaGalleryProps = { title: string; description: string; items: GalleryItem[] };

const font = "[font-family:ui-sans-serif,system-ui,sans-serif]";
const INITIAL: GalleryFilter = { event: ALL, season: ALL };
// Ancho real de cada miniatura: contenedor de 1400 px con padding 16/24/32 px y separación de 16 px (RNF-02).
const THUMB_SIZES =
  "(min-width: 1400px) 435px, (min-width: 1024px) calc((100vw - 96px) / 3), (min-width: 768px) calc((100vw - 64px) / 2), (min-width: 640px) calc((100vw - 48px) / 2), calc(100vw - 32px)";
// Visor del lightbox: hasta 1200 px, con 1 rem de margen a cada lado en pantallas más estrechas.
const VIEWER_SIZES = "(min-width: 1232px) 1200px, calc(100vw - 2rem)";
const iconButton =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-(--color-control-border) bg-(--color-surface) text-(--color-text) transition-colors duration-150 hover:bg-(--color-highlight) disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-(--color-surface) motion-reduce:transition-none";

/** Galería: filtros por evento y temporada, mosaico en orden de lectura y lightbox propio sobre el Dialog del proyecto. */
export function MediaGallery({ title, description, items }: MediaGalleryProps) {
  const id = useId();
  const [filter, setFilter] = useState<GalleryFilter>(INITIAL);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [failed, setFailed] = useState<Set<string>>(() => new Set());
  const opener = useRef<HTMLButtonElement | null>(null);
  const resultsRef = useRef<HTMLParagraphElement>(null);

  const options = useMemo(() => galleryOptions(items), [items]);
  const visible = useMemo(() => filterGallery(items, filter), [items, filter]);
  const active = filter.event !== ALL || filter.season !== ALL;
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
      <div className="mx-auto w-full max-w-[1400px] px-4 py-24 md:px-6 lg:px-8 lg:py-32">
        <h1 id={`${id}-t`} className={`text-3xl leading-[1.08] font-medium tracking-[-0.025em] text-(--color-text) lg:text-5xl ${font}`}>
          {title}
        </h1>
        <p className="mt-5 max-w-[672px] text-base leading-relaxed text-(--color-text-muted) lg:text-lg">{description}</p>

        {items.length === 0 ? (
          <p className="mt-12 rounded-2xl border border-(--color-border) bg-(--color-surface) p-6 text-(--color-text)">Todavía no hay fotos o videos publicados.</p>
        ) : (
          <>
            <div className="mt-12 flex flex-wrap items-end gap-x-4 gap-y-3 rounded-2xl border border-(--color-border) bg-(--color-surface) p-3 lg:mt-16">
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
              <div className="flex min-h-11 flex-1 flex-wrap items-center justify-end gap-x-4 gap-y-1 px-1">
                <p ref={resultsRef} tabIndex={-1} aria-live="polite" className="text-sm text-(--color-text-muted)">
                  {countLabel(visible.length)}
                </p>
                {active && <ClearButton onClick={() => setFilter(INITIAL)} />}
              </div>
            </div>

            {visible.length > 0 ? (
              // Grid con filas de 8 px: cada miniatura ocupa filas según su proporción y el orden visual sigue el del DOM.
              <ul className="mt-8 grid grid-cols-1 gap-x-4 sm:auto-rows-[8px] sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((m, i) => (
                  <li key={m.id} className="pb-4 sm:[grid-row:span_var(--span)]" style={{ "--span": rowSpan(m.width, m.height) } as React.CSSProperties}>
                    <button
                      type="button"
                      onClick={(e) => {
                        opener.current = e.currentTarget;
                        setActiveId(m.id);
                      }}
                      className="group flex h-full w-full flex-col rounded-2xl text-left"
                    >
                      <span
                        className="relative block aspect-(--ar) w-full overflow-hidden rounded-2xl bg-(--color-highlight) sm:aspect-auto sm:min-h-0 sm:flex-1"
                        style={{ "--ar": `${m.width} / ${m.height}` } as React.CSSProperties}
                      >
                        {failed.has(m.id) ? (
                          <MediaError />
                        ) : (
                          <Image
                            src={m.thumbSrc ?? m.src}
                            alt={m.alt}
                            fill
                            sizes={THUMB_SIZES}
                            priority={i < 3}
                            onError={() => markFailed(m.id)}
                            className="object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                          />
                        )}
                        {m.type === "video" && (
                          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-(--color-surface) px-3 py-1.5 text-xs font-medium text-(--color-text)">
                            <PlayIcon aria-hidden className="size-3.5 fill-current" />
                            Video
                          </span>
                        )}
                      </span>
                      <span className="mt-2 block truncate text-[13px] leading-5 text-(--color-text-muted)">
                        {[m.eventName, m.dateLabel].filter(Boolean).join(" · ")}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-8 flex flex-col items-start gap-3 rounded-2xl border border-(--color-border) bg-(--color-surface) p-6">
                <p className="text-(--color-text)">No hay contenido para estos filtros.</p>
                <ClearButton onClick={() => setFilter(INITIAL)} />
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
              <div className="flex items-center justify-between gap-4 p-3">
                <p className="px-2 text-sm text-(--color-text-muted)" aria-hidden>
                  {index + 1} de {visible.length}
                </p>
                <p className="sr-only" aria-live="polite">
                  Elemento {index + 1} de {visible.length}: {current.alt}
                </p>
                <DialogClose className={iconButton} aria-label="Cerrar">
                  <XIcon aria-hidden className="size-5" />
                </DialogClose>
              </div>

              {/* key: al cambiar de elemento se desmonta el visor anterior (y su iframe, que deja de sonar). */}
              <Viewer key={current.id} item={current} failed={failed.has(current.id)} onError={() => markFailed(current.id)} />

              <div className="flex items-start gap-3 p-3 sm:p-4">
                <button type="button" onClick={() => go(-1)} disabled={index <= 0} aria-label="Anterior" className={iconButton}>
                  <ChevronLeftIcon aria-hidden className="size-5" />
                </button>
                <div className="min-w-0 flex-1 px-1 py-1">
                  <DialogTitle className="text-base leading-6 font-medium tracking-normal text-(--color-text) [font-family:ui-sans-serif,system-ui,sans-serif]!">{current.alt}</DialogTitle>
                  <p className="mt-1 text-[13px] leading-5 text-(--color-text-muted)">
                    {[current.eventName, current.dateLabel, current.credit && `Crédito: ${current.credit}`].filter(Boolean).join(" · ")}
                  </p>
                </div>
                <button type="button" onClick={() => go(1)} disabled={index >= visible.length - 1} aria-label="Siguiente" className={iconButton}>
                  <ChevronRightIcon aria-hidden className="size-5" />
                </button>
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
    <div className="px-3 sm:px-4">
      <div className="relative h-[min(65dvh,calc((100vw-2rem)*0.75))] min-h-56 w-full overflow-hidden rounded-xl bg-(--color-highlight)">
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
    <div className="flex min-w-[min(100%,14rem)] flex-1 flex-col gap-1 sm:flex-none">
      <label htmlFor={id} className="px-1 text-xs font-medium text-(--color-text-muted)">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            "h-11 w-full appearance-none rounded-full border bg-(--color-surface) pr-10 pl-4 text-sm font-medium text-(--color-text) transition-colors duration-150 motion-reduce:transition-none",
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
