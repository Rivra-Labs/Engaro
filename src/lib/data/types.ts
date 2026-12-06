// Modelo de lectura pública, según los campos de cada RF de docs/requirements.md.
import type { PersonalBest, Preparation } from "../athlete-profile.ts";

/** RN-01. Solo `published` llega a las vistas públicas. */
export type Status = "draft" | "published" | "retired";

export type Image = { src: string; alt: string; width: number; height: number };

export type TeamInfo = {
  /** Logotipo oficial (design/engaro.jpg con el fondo blanco vuelto transparente). */
  brand: {
    /** Completo, con el texto "Proyecto Engaro": para tamaños medianos (hero). */
    logo: Image;
    /** Solo el emblema: para tamaños pequeños (navegación), donde el texto no se leería. */
    emblem: Image;
  };
  /** Portada (RF-01). */
  hero: {
    /** Una línea por renglón. */
    titleLines: string[];
    intro: string;
    /** LCP de la portada; sin ella se muestra un recuadro de marca. */
    photo?: Image;
    /** Video propio (MP4/WebM) que sustituye a la foto tras cargar; sin él no hay video (P-07). */
    videoSrc?: string;
  };
  history: string;
  philosophy: string;
  values: { title: string; description: string }[];
  /** Sección "Sobre el club" (About 9). Datos provisionales. */
  about: {
    clubName: string;
    /** Una línea por renglón en escritorio. */
    titleLines: string[];
    description: string;
    /** Ruta en public/ (p. ej. "/images/club-amanecer.webp"); sin ella se muestra un recuadro. */
    imageSrc?: string;
    imageAlt: string;
    /** URL de inserción (p. ej. https://www.youtube-nocookie.com/embed/ID). Sin ella no se muestra el botón. */
    videoUrl?: string;
    videoLabel: string;
    videoDuration: string;
    metrics: { value: string; description: string }[];
  };
  milestones: { year: number; title: string; description?: string; photo?: Image }[];
  coach: {
    name: string;
    role: string;
    /** Breve descripción de su especialidad. */
    bio: string;
    photo?: Image;
    stats: { value: string; label: string }[];
    /** Perfil público para el botón "Seguir"; sin él, el botón no se muestra. */
    followUrl?: string;
    /** De lo más reciente a lo más antiguo. */
    career: { company: string; role: string; location: string; period: string; description?: string }[];
  };
  contact: {
    email?: string;
    phone?: string;
    address: string;
    mapEmbedUrl?: string;
    socials: { label: string; url: string }[];
  };
  trainingSchedule: { place: string; days: string; time: string }[];
  /** Página Únete. Vacío = "Consulta los detalles con el club": no se inventan requisitos ni respuestas. */
  join: {
    /** Foto REAL del equipo para la cabecera; sin ella la cabecera va centrada y sin imagen. */
    photo?: Image;
    requirements: string[];
    places: { name: string; address?: string }[];
    faq: { question: string; answer: string }[];
  };
};

export type Athlete = {
  slug: string;
  name: string;
  /** Solo presente si su publicación está autorizada (RN-03). */
  photo?: Image;
  /** Ids de distancia (p. ej. "10k", "trail"); un atleta puede tener varias. */
  specialties: string[];
  /** Id de categoría asignada por el equipo; nunca se deduce de la edad. */
  category: string;
  /** Objetivo actual, p. ej. "Preparando mi próximo medio maratón". */
  currentGoal?: string;
  /** Presentación breve (2-3 líneas) de la cabecera del perfil. */
  description: string;
  /** Texto ampliado opcional; solo si aporta algo distinto de la descripción. */
  about?: string;
  personalBests: PersonalBest[];
  preparations: Preparation[];
  experience?: string;
  achievements?: { year: number; title: string }[];
  /** Aparece en el carrusel de la portada. */
  featured?: boolean;
  status: Status;
};

export type Result = {
  id: string;
  athleteSlug: string;
  competition: string;
  date: string; // ISO
  distanceKm: number;
  timeSeconds: number;
  overallPosition?: number;
  categoryPosition?: number;
  status: Status;
};

export type NewsPost = {
  slug: string;
  title: string;
  excerpt: string;
  body: string; // markdown
  publishedAt: string; // ISO
  cover?: Image;
  /** Id de newsCategories (src/lib/site.ts). */
  category: string;
  author?: { name: string; avatar?: Image };
  /** Noticia destacada del listado; si ninguna lo está, se usa la más reciente. */
  featured?: boolean;
  status: Status;
};

export type EventKind = "competencia" | "entrenamiento" | "actividad";

export type TeamEvent = {
  slug: string;
  name: string;
  kind: EventKind;
  /** Markdown simple; opcional. */
  description?: string;
  /** ISO con offset ("2026-12-20T07:00:00-06:00") o solo fecha ("2027-01-09") si la hora está por confirmar. */
  startsAt: string;
  endsAt?: string;
  /** Zona IANA del evento; por defecto la del equipo (America/Merida). */
  timeZone?: string;
  locationName?: string;
  address?: string;
  photo?: Image;
  /** Slugs de atletas; solo se muestran los publicados. */
  participantSlugs: string[];
  /** Solo se muestra si es una URL externa válida (src/lib/url.ts). */
  registrationUrl?: string;
  status: Status;
};

type MediaBase = {
  id: string;
  /** Fecha ISO para ordenar (más recientes primero). */
  date: string;
  eventSlug?: string;
  /** Temporada = año calendario (P-03 provisional). */
  season: number;
  athleteSlugs: string[];
  credit?: string;
  status: Status;
};
export type Media =
  /** `image.alt` es el pie descriptivo; `thumbnail` es una versión ligera opcional para el mosaico. */
  | (MediaBase & { type: "photo"; image: Image; thumbnail?: string })
  /** Solo YouTube por ahora (P-07 sin decidir). `title` es el texto alternativo y el pie. */
  | (MediaBase & { type: "video"; provider: "youtube"; youtubeId: string; title: string; poster: Image });

/** Nivel de colaboración: el orden de presentación es explícito, nunca alfabético ni deducido del nombre. */
export type SponsorLevel = {
  id: string;
  name: string;
  description?: string;
  order: number;
  /** Destaca el nivel con el acento dorado (p. ej. el patrocinio principal). */
  featured?: boolean;
};

export type Sponsor = {
  id: string;
  name: string;
  /** Versión oficial para fondo claro; sin ella se muestra el nombre. */
  logo?: Image;
  description: string;
  /** Sitio web o red social; solo se enlaza si es una URL externa válida. */
  url?: string;
  levelId: string;
  /** Orden editorial dentro de su nivel. */
  order: number;
  status: Status;
};
