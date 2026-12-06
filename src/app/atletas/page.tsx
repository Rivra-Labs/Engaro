import type { Metadata } from "next";
import { AthleteDirectory, type Athlete } from "@/components/athlete-directory";
import { getAthletes } from "@/lib/data";
import { athleteHref, categoryOptions, specialtyOptions } from "@/lib/site";

export const metadata: Metadata = {
  title: "Atletas",
  description: "Conoce a los atletas de Engaro y filtra por especialidad y categoría.",
};

export default async function AtletasPage() {
  const athletes: Athlete[] = (await getAthletes()).map((a) => ({
    id: a.slug,
    name: a.name,
    imageSrc: a.photo?.src,
    imageAlt: a.photo?.alt ?? `Retrato de ${a.name}`,
    specialties: a.specialties,
    category: a.category,
    currentGoal: a.currentGoal,
    profileUrl: athleteHref(a.slug),
  }));

  return (
    <AthleteDirectory
      athletes={athletes}
      title="Cada runner tiene una historia."
      description="Distintas distancias, una misma pasión. Conoce a quienes comparten los kilómetros y dan vida a nuestro club."
      specialtyOptions={specialtyOptions}
      categoryOptions={categoryOptions}
    />
  );
}
