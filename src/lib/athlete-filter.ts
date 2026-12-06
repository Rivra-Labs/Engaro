// Filtro del directorio de atletas: un valor por grupo, grupos combinados con AND.
export const ALL = "all";

export type FilterOption = { id: string; label: string };
export type Filterable = { specialties: string[]; category: string };
export type Selection = { specialty: string; category: string };

const bySpecialty = (id: string) => (a: Filterable) => id === ALL || a.specialties.includes(id);
const byCategory = (id: string) => (a: Filterable) => id === ALL || a.category === id;

/** Conserva el orden original de la lista. */
export const filterAthletes = <T extends Filterable>(list: T[], s: Selection) =>
  list.filter((a) => bySpecialty(s.specialty)(a) && byCategory(s.category)(a));

/** Conteo de cada opción aplicando solo la selección del otro grupo; "Todas" es el total compatible. */
export function countOptions(list: Filterable[], s: Selection, specialties: FilterOption[], categories: FilterOption[]) {
  const inCategory = list.filter(byCategory(s.category));
  const inSpecialty = list.filter(bySpecialty(s.specialty));
  return {
    specialty: Object.fromEntries(specialties.map((o) => [o.id, inCategory.filter(bySpecialty(o.id)).length])),
    category: Object.fromEntries(categories.map((o) => [o.id, inSpecialty.filter(byCategory(o.id)).length])),
  } as { specialty: Record<string, number>; category: Record<string, number> };
}
