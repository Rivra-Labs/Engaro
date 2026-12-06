import type { Metadata } from "next";
import { AboutClub } from "@/components/about-club";
import { CoachProfile } from "@/components/coach-profile";
import { ContactForm } from "@/components/contact-form";
import { MilestoneTimeline } from "@/components/milestone-timeline";
import { getTeamInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Equipo",
  description: "Historia, hitos y entrenador de Engaro, el equipo de running de Calkiní, Campeche.",
};

export default async function EquipoPage() {
  const team = await getTeamInfo();

  return (
    <>
      <AboutClub headingAs="h1" {...team.about} />
      <MilestoneTimeline eyebrow="Hitos" title="Nuestro camino" milestones={team.milestones} />
      <CoachProfile eyebrow="Entrenador" coach={team.coach} />
      {/* Sin onSubmit: en la demo estática no hay servicio de envío (ver plan, "Objetivo actual"). */}
      <ContactForm
        titleLines={["Tu próximo kilómetro", "empieza en equipo."]}
        description="¿Quieres correr con nosotros? Escríbenos para conocer los entrenamientos, resolver tus dudas y encontrar tu lugar en el club."
        levels={["Quiero empezar", "Corro ocasionalmente", "Entreno con frecuencia", "Me preparo para una carrera"]}
      />
    </>
  );
}
