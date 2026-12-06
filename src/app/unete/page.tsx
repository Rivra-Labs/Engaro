import type { Metadata } from "next";
import Image from "next/image";
import { JoinFaq, JoinInfo, JoinSteps } from "@/components/join/join-sections";
import { JoinWizard } from "@/components/join/join-wizard";
import { getTeamInfo } from "@/lib/data";
import { joinSchemaDemo } from "@/lib/join/demo-schema";

export const metadata: Metadata = {
  title: "Únete",
  description: "Conoce cómo entrenamos, los horarios y lugares, y cuéntanos un poco de ti para unirte al club.",
};

const font = "[font-family:ui-sans-serif,system-ui,sans-serif]";

export default async function UnetePage() {
  const team = await getTeamInfo();
  const { photo } = team.join;
  const schedule = team.trainingSchedule.map((s) => ({ days: s.days, time: s.time, place: s.place }));

  return (
    <div className={`bg-(--color-background) ${font}`}>
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-9 px-5 pt-8 pb-12 md:px-8 lg:gap-14 lg:pt-14 lg:pb-16">
        {/* Con foto real: dos columnas. Sin ella: cabecera centrada, sin columna vacía ni placeholder. */}
        <header className={photo ? "grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12" : "mx-auto max-w-[720px] text-center"}>
          <div>
            <h1 className={`text-3xl leading-[1.08] font-medium tracking-[-0.025em] text-(--color-text) lg:text-5xl ${font}`}>Tu primer paso para correr en equipo.</h1>
            <p className="mt-4 text-base leading-relaxed text-(--color-text-muted) lg:text-lg">
              Conoce cómo entrenamos y cuéntanos un poco de ti para empezar a compartir kilómetros.
            </p>
            <a
              href="#solicitud"
              className="mt-6 inline-flex min-h-11 items-center rounded-full bg-(--color-primary) px-6 text-sm font-medium text-(--color-on-primary) transition-colors duration-150 hover:bg-(--color-primary-hover) active:bg-(--color-primary-active) motion-reduce:transition-none"
            >
              Quiero unirme
            </a>
          </div>
          {photo && (
            <div className="relative aspect-[4/3] overflow-hidden rounded-[16px]">
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 568px, calc(100vw - 40px)" className="object-cover" />
            </div>
          )}
        </header>

        <JoinSteps
          title="Cómo integrarse"
          steps={[
            { title: "Conoce el club", description: "Consulta los requisitos, horarios y puntos de encuentro." },
            { title: "Cuéntanos sobre ti", description: "Responde unas preguntas breves y deja un medio de contacto." },
            // Proceso real (FAQ de RF-09): el club revisa y contacta; enviar no confirma el ingreso.
            { title: "Coordinamos tu incorporación", description: "Revisamos tu solicitud y te contactamos para resolver tus dudas. Enviarla no confirma tu ingreso: lo decide el equipo." },
          ]}
        />

        <JoinInfo requirements={team.join.requirements} schedule={schedule} places={team.join.places} />

        <JoinWizard schema={joinSchemaDemo} title="Cuéntanos un poco de ti" />

        {/* Horarios y lugares ya están arriba: el FAQ no los repite. */}
        <JoinFaq title="Preguntas frecuentes" items={team.join.faq} />
      </div>
    </div>
  );
}
