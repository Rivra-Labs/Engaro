import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDownIcon, ArrowUpRightIcon } from "lucide-react";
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
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-10 px-5 pt-5 pb-12 md:px-8 md:pt-8 lg:gap-14 lg:pb-16">
        {/* La foto es opcional; sin ella se explica el siguiente paso del proceso. */}
        <header className={`surface-dark grid gap-8 rounded-[28px] bg-petroleum p-6 text-white sm:p-9 lg:p-12 ${photo ? "items-center lg:grid-cols-2 lg:gap-12" : "lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-end"}`}>
          <div className="min-w-0">
            <p className="mb-4 text-xs font-semibold tracking-[0.18em] uppercase text-turquoise-bright">Únete a Proyecto Engaro</p>
            <h1 className={`max-w-[650px] text-[clamp(2rem,5vw,3.75rem)] leading-[1.08] font-medium tracking-[-0.04em] text-balance ${font}`}>Tu primer paso para correr en equipo.</h1>
            <p className="mt-5 max-w-[520px] text-base leading-relaxed text-white/85 lg:text-lg">
              Conoce cómo entrenamos y cuéntanos un poco de ti para empezar a compartir kilómetros.
            </p>
            <a
              href="#solicitud"
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-6 rounded-full bg-white px-6 text-base font-semibold text-petroleum transition-colors duration-150 hover:bg-(--color-highlight) motion-reduce:transition-none sm:w-auto"
            >
              Quiero unirme
              <ArrowDownIcon aria-hidden className="size-4" />
            </a>
          </div>
          {photo && (
            <div className="relative aspect-[4/3] overflow-hidden rounded-[16px]">
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 568px, calc(100vw - 40px)" className="object-cover" />
            </div>
          )}
          {!photo && (
            <div className="min-w-0 border-t border-white/25 pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <ArrowUpRightIcon aria-hidden className="mb-4 hidden size-9 text-turquoise-bright lg:block" />
              <p className="text-lg leading-relaxed font-medium text-balance">Conoce el club.<br />Cuéntanos tu historia.<br />Compartamos kilómetros.</p>
              <p className="mt-3 text-sm leading-relaxed text-white/75">El equipo revisará tu solicitud y te orientará sobre el siguiente paso.</p>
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

        <div className="grid min-w-0 grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-10">
          <JoinInfo requirements={team.join.requirements} schedule={schedule} places={team.join.places} />
          <JoinWizard schema={joinSchemaDemo} title="Cuéntanos un poco de ti" description="Empecemos por tu experiencia. Después, tus objetivos y cómo contactarte." />
        </div>

        {/* Horarios y lugares ya están arriba: el FAQ no los repite. */}
        <JoinFaq title="Preguntas frecuentes" items={team.join.faq} />
      </div>
    </div>
  );
}
