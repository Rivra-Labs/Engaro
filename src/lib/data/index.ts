// Capa de lectura pública. Hoy lee datos de ejemplo; al tener API/CMS se cambia
// el cuerpo de estas funciones y las vistas no se tocan.
// Toda función aquí devuelve solo contenido publicado (RN-01) y sin vínculos a
// elementos no visibles (RN-02).
import * as db from "./mock.ts";
import type { Athlete } from "./types";
import { formatDate, isUpcoming, seasonOf } from "../format.ts";

const published = <T extends { status: string }>(items: T[]) => items.filter((i) => i.status === "published");
const publishedAthlete = (slug: string) => published(db.athletes).find((a) => a.slug === slug);
const uniqueSorted = <T>(values: T[]) => [...new Set(values)].sort() as T[];

export async function getTeamInfo() {
  return db.team;
}

/** Atletas publicados en el orden definido por el equipo; el filtrado ocurre en el cliente. */
export async function getAthletes() {
  return published(db.athletes);
}

/** Destacados para el carrusel de la portada, en el mismo orden que el directorio. */
export async function getFeaturedAthletes() {
  return published(db.athletes).filter((a) => a.featured);
}

export async function getAthlete(slug: string) {
  return publishedAthlete(slug);
}

export type ResultRow = (typeof db.results)[number] & { athlete: Athlete };

/** shortcut: oculta resultados de atletas no publicados hasta que se decida P-05. */
export async function getResults(filter: { athlete?: string; distanceKm?: number; season?: number } = {}): Promise<ResultRow[]> {
  return published(db.results)
    .flatMap((r) => {
      const athlete = publishedAthlete(r.athleteSlug);
      return athlete ? [{ ...r, athlete }] : [];
    })
    .filter(
      (r) =>
        (!filter.athlete || r.athleteSlug === filter.athlete) &&
        (filter.distanceKm === undefined || r.distanceKm === filter.distanceKm) &&
        (filter.season === undefined || seasonOf(r.date) === filter.season),
    )
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getResultFilterOptions() {
  const rows = await getResults();
  return {
    athletes: uniqueSorted(rows.map((r) => r.athleteSlug)).map((slug) => publishedAthlete(slug)!),
    distances: [...new Set(rows.map((r) => r.distanceKm))].sort((a, b) => a - b),
    seasons: [...new Set(rows.map((r) => seasonOf(r.date)))].sort((a, b) => b - a),
  };
}

/**
 * Cifras de la portada calculadas de los resultados publicados (nunca escritas a mano) de la temporada
 * más reciente con resultados. Si esa temporada sigue en curso, incluye la fecha de corte.
 * Sin resultados devuelve undefined: "desconocido" no se muestra como cero.
 */
export async function getResultHighlights(now = new Date()) {
  const rows = (await getResults()).filter((r) => new Date(r.date) <= now);
  if (!rows.length) return undefined;
  const season = seasonOf(rows[0].date); // getResults ya ordena del más reciente al más antiguo
  const day = (iso: string) => iso.slice(0, 10);
  // Un mismo atleta en la misma competencia y día cuenta una vez aunque se haya capturado dos veces.
  const unique = [...new Map(rows.filter((r) => seasonOf(r.date) === season).map((r) => [`${r.athleteSlug}|${r.competition}|${day(r.date)}`, r])).values()];
  return {
    season,
    cutoff: season === seasonOf(now.toISOString()) ? formatDate(now.toISOString()) : undefined,
    source: "Calculado a partir de los resultados publicados del club.",
    metrics: [
      { label: `Competencias ${season}`, value: new Set(unique.map((r) => `${r.competition}|${day(r.date)}`)).size },
      { label: `Resultados registrados ${season}`, value: unique.length },
      { label: `Podios de categoría ${season}`, value: unique.filter((r) => r.categoryPosition !== undefined && r.categoryPosition <= 3).length },
    ],
  };
}

// Publicadas y con fecha ya cumplida: una noticia programada no se ve antes de tiempo.
const visibleNews = (now: Date) => published(db.news).filter((n) => new Date(n.publishedAt) <= now);

/** Más recientes primero (RF-05). */
export async function getNews(now = new Date()) {
  return visibleNews(now).sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export async function getNewsPost(slug: string, now = new Date()) {
  return visibleNews(now).find((n) => n.slug === slug);
}

const withParticipants = (e: (typeof db.events)[number]) => ({
  ...e,
  participants: e.participantSlugs.flatMap((s) => publishedAthlete(s) ?? []),
});

export async function getEvents(now = new Date()) {
  const all = published(db.events).map(withParticipants);
  return {
    upcoming: all.filter((e) => isUpcoming(e.startsAt, now)).sort((a, b) => a.startsAt.localeCompare(b.startsAt)),
    past: all.filter((e) => !isUpcoming(e.startsAt, now)).sort((a, b) => b.startsAt.localeCompare(a.startsAt)),
  };
}

export async function getEvent(slug: string) {
  const e = published(db.events).find((x) => x.slug === slug);
  return e && withParticipants(e);
}

/** Multimedia publicada, más reciente primero; la asociación a un evento no publicado se descarta (RN-02). El filtrado ocurre en el cliente. */
export async function getMedia() {
  const events = new Map(published(db.events).map((e) => [e.slug, e]));
  return published(db.media)
    .map((m) => ({ ...m, event: m.eventSlug ? events.get(m.eventSlug) : undefined }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** Patrocinadores publicados agrupados por nivel (orden explícito del nivel y orden editorial dentro). Sin grupos vacíos ni niveles inexistentes. */
export async function getSponsorGroups() {
  const sponsors = published(db.sponsors);
  return [...db.sponsorLevels]
    .sort((a, b) => a.order - b.order)
    .map((level) => ({ level, sponsors: sponsors.filter((s) => s.levelId === level.id).sort((a, b) => a.order - b.order) }))
    .filter((g) => g.sponsors.length > 0);
}
