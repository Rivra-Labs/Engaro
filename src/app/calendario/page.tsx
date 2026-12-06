import type { Metadata } from "next";
import { EventDetail, eventDetailProps } from "@/components/event-detail";
import { EventList } from "@/components/event-list";
import { getEvents } from "@/lib/data";

export const metadata: Metadata = { title: "Calendario", description: "Las próximas carreras del club: fecha, hora, lugar y participantes." };

export default async function CalendarioPage() {
  // shortcut: el "próximo" se decide al compilar; en la demo estática hay que recompilar para que avance.
  const { upcoming, past } = await getEvents();
  const event = upcoming[0] ?? past[0];

  const next = upcoming.slice(1);
  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 pt-8 pb-12 [font-family:ui-sans-serif,system-ui,sans-serif] md:px-8 lg:pt-12 lg:pb-16">
      <header className="mb-6 border-b border-(--color-border) pb-6 md:mb-8 md:pb-8">
        <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-(--color-link) uppercase">La próxima salida empieza aquí</p>
        <h1 className="text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.035em] text-(--color-text) [font-family:inherit]">Calendario del equipo.</h1>
        <p className="mt-4 max-w-[600px] text-base leading-relaxed text-(--color-text-muted)">Carreras y entrenamientos para compartir kilómetros. Consulta las fechas, conoce los detalles y prepara tu próxima salida.</p>
      </header>
      {event ? <EventDetail {...eventDetailProps(event)} embedded eyebrow={upcoming[0] ? "Próximo evento" : "Último evento"} /> : (
        <p className="rounded-2xl border border-(--color-border) bg-(--color-surface) p-6 text-(--color-text-muted)">Todavía no hay eventos publicados.</p>
      )}
      {next.length > 0 && (
        <section aria-labelledby="proximas-carreras" className="mt-9 md:mt-12">
          <h2 id="proximas-carreras" className="[font-family:inherit] text-2xl font-medium tracking-[-0.02em] text-(--color-text) lg:text-4xl">
            En la agenda
          </h2>
          <div className="mt-5">
            <EventList events={next} variant="agenda" />
          </div>
        </section>
      )}
    </div>
  );
}
