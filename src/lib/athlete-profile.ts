// Reglas de presentación del perfil de atleta. Solo ordenan: nunca convierten ni comparan marcas entre pruebas.
export type PersonalBest = {
  id: string;
  eventLabel: string;
  distanceMeters?: number;
  timeSeconds: number;
  raceName?: string;
  /** Fecha ISO de calendario (AAAA-MM-DD). */
  achievedAt?: string;
  elevationGainMeters?: number;
  featured?: boolean;
};

export type PreparationStatus = "planned" | "active" | "completed";

export type Preparation = {
  id: string;
  title: string;
  distanceLabel: string;
  targetDate?: string;
  goal?: string;
  status: PreparationStatus;
};

/** De menor a mayor distancia; las pruebas sin distancia comparable van al final en su orden original. */
export const sortPersonalBests = (list: PersonalBest[]) =>
  list
    .map((pb, i) => ({ pb, i }))
    .sort((a, b) => (a.pb.distanceMeters ?? Infinity) - (b.pb.distanceMeters ?? Infinity) || a.i - b.i)
    .map(({ pb }) => pb);

/** Hasta tres marcas para la franja: las marcadas como destacadas o, si no hay, las primeras por distancia. */
export function featuredBests(list: PersonalBest[]) {
  const sorted = sortPersonalBests(list);
  const flagged = sorted.filter((pb) => pb.featured);
  return (flagged.length ? flagged : sorted).slice(0, 3);
}

const STATUS_ORDER: PreparationStatus[] = ["active", "planned", "completed"];
export const STATUS_LABEL: Record<PreparationStatus, string> = { active: "En preparación", planned: "Planificada", completed: "Completada" };

/** Activas primero, luego planificadas y completadas; dentro de cada estado, por fecha objetivo. */
export const sortPreparations = (list: Preparation[]) =>
  [...list].sort(
    (a, b) =>
      STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status) ||
      (a.targetDate ?? "9999").localeCompare(b.targetDate ?? "9999"),
  );

/** ["10 km", "Medio maratón"] → "10 km y medio maratón". */
export function joinLabels(labels: string[]) {
  const lower = labels.map((l, i) => (i === 0 ? l : l.charAt(0).toLowerCase() + l.slice(1)));
  return new Intl.ListFormat("es", { type: "conjunction" }).format(lower);
}
