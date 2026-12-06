// Galería: un solo formato para filtros, mosaico y lightbox.
export const ALL = "all";

type Base = {
  id: string;
  /** Texto alternativo y pie de foto. */
  alt: string;
  eventSlug?: string;
  eventName?: string;
  season: number;
  dateLabel: string;
  credit?: string;
  /** Imagen principal (foto) o póster (video), con su proporción real. */
  src: string;
  width: number;
  height: number;
  /** Versión ligera para el mosaico; si falta se usa src. */
  thumbSrc?: string;
};
export type GalleryItem = (Base & { type: "image" }) | (Base & { type: "video"; provider: "youtube"; videoId: string });
export type GalleryFilter = { event: string; season: string };

export const filterGallery = (items: GalleryItem[], f: GalleryFilter) =>
  items.filter((m) => (f.event === ALL || m.eventSlug === f.event) && (f.season === ALL || String(m.season) === f.season));

/** Opciones a partir de los datos, en orden estable: eventos por aparición y temporadas de la más reciente a la más antigua. */
export function galleryOptions(items: GalleryItem[]) {
  const events = new Map<string, string>();
  for (const m of items) if (m.eventSlug && m.eventName) events.set(m.eventSlug, m.eventName);
  const seasons = [...new Set(items.map((m) => m.season))].sort((a, b) => b - a);
  return {
    events: [...events].map(([id, label]) => ({ id, label })),
    seasons: seasons.map((s) => ({ id: String(s), label: `Temporada ${s}` })),
  };
}

export const countLabel = (n: number) => `${n} ${n === 1 ? "elemento" : "elementos"}`;

/** Identificador de YouTube: 11 caracteres [A-Za-z0-9_-]. Cualquier otro valor no se inserta. */
export const isYouTubeId = (id: string) => /^[A-Za-z0-9_-]{11}$/.test(id);
export const youTubeEmbed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?controls=1&rel=0&cc_load_policy=1`;
export const youTubeWatch = (id: string) => `https://www.youtube.com/watch?v=${id}`;

/**
 * Filas de 8 px que ocupa una miniatura en el mosaico (grid con filas fijas en orden de lectura, sin masonry de columnas).
 * Ancho de referencia de columna ~400 px, más pie (~44 px) y separación (16 px).
 */
export const ROW = 8;
export const rowSpan = (width: number, height: number) => Math.ceil((400 * (height / width) + 44 + 16) / ROW);
