// Navegación global; la usan el navbar y (después) el footer.
export const navItems = [
  { label: "Equipo", href: "/equipo" },
  { label: "Atletas", href: "/atletas" },
  { label: "Resultados", href: "/resultados" },
  { label: "Noticias", href: "/noticias" },
  { label: "Calendario", href: "/calendario" },
  { label: "Galería", href: "/galeria" },
  { label: "Patrocinadores", href: "/patrocinadores" },
];

// Catálogos de atletas: ids estables en los datos, etiquetas editables aquí. "all" = Todas en los filtros.
export const specialtyOptions = [
  { id: "all", label: "Todas" },
  { id: "5k", label: "5 km" },
  { id: "10k", label: "10 km" },
  { id: "21k", label: "Medio maratón" },
  { id: "42k", label: "Maratón" },
  { id: "trail", label: "Trail" },
];
export const categoryOptions = [
  { id: "all", label: "Todas" },
  { id: "juvenil", label: "Juvenil" },
  { id: "libre", label: "Libre" },
  { id: "master", label: "Máster" },
  { id: "veteranos", label: "Veteranos" },
];

// Categorías de noticias (ids en los datos, etiquetas aquí). "all" = Todas en el filtro.
export const newsCategories = [
  { id: "all", label: "Todas" },
  { id: "club", label: "Club" },
  { id: "carreras", label: "Carreras" },
  { id: "resultados", label: "Resultados" },
  { id: "comunidad", label: "Comunidad" },
];

/** URL única de cada noticia: la usan la portada, el listado y cualquier otro enlace. */
export const newsHref = (slug: string) => `/noticias/${slug}/`;
/** Igual para perfiles de atleta, fichas de evento y el ancla de cada patrocinador. */
export const athleteHref = (slug: string) => `/atletas/${slug}/`;
export const eventHref = (slug: string) => `/calendario/${slug}/`;
export const sponsorAnchor = (id: string) => `patrocinador-${id}`;
export const sponsorHref = (id: string) => `/patrocinadores/#${sponsorAnchor(id)}`;

export const joinCta = { label: "Únete", href: "/unete" };
