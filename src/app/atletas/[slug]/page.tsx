import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AthleteProfileCard } from "@/components/athlete-profile-card";
import { getAthlete, getAthletes } from "@/lib/data";
import { categoryOptions, specialtyOptions } from "@/lib/site";

// Sitio estático: solo existen los perfiles publicados al compilar; el resto da 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getAthletes()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/atletas/[slug]">): Promise<Metadata> {
  const a = await getAthlete((await params).slug);
  return a ? { title: a.name, description: a.description } : {};
}

export default async function AtletaPage({ params }: PageProps<"/atletas/[slug]">) {
  const a = await getAthlete((await params).slug);
  if (!a) notFound();

  return (
    <AthleteProfileCard
      athlete={{
        id: a.slug,
        name: a.name,
        imageSrc: a.photo?.src,
        imageAlt: a.photo?.alt,
        description: a.description,
        about: a.about,
        specialties: a.specialties,
        category: a.category,
        currentGoal: a.currentGoal,
        personalBests: a.personalBests,
        preparations: a.preparations,
      }}
      specialtyOptions={specialtyOptions}
      categoryOptions={categoryOptions}
    />
  );
}
