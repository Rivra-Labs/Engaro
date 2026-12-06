import type { Metadata } from "next";
import { EventDetail, eventDetailProps } from "@/components/event-detail";
import { EventList } from "@/components/event-list";
import { getEvents } from "@/lib/data";

export const metadata: Metadata = { title: "Calendario", description: "Las próximas carreras del club: fecha, hora, lugar y participantes." };

export default async function CalendarioPage() {
  // shortcut: el "próximo" se decide al compilar; en la demo estática hay que recompilar para que avance.
  const { upcoming, past } = await getEvents();
  const event = upcoming[0] ?? past[0];

  if (!event) {
    return (
      <div className="mx-auto w-full max-w-[1400px] px-4 py-24 [font-family:ui-sans-serif,system-ui,sans-serif] md:px-6 lg:px-8 lg:py-32">
        <h1 className="[font-family:inherit] text-3xl font-medium tracking-[-0.025em] text-(--color-text) lg:text-5xl">Calendario</h1>
        <p className="mt-5 text-(--color-text-muted)">Todavía no hay eventos publicados.</p>
      </div>
    );
  }
  const next = upcoming.slice(1);
  return (
    <EventDetail {...eventDetailProps(event)} eyebrow={upcoming[0] ? "Próxima carrera" : "Última carrera"}>
      {next.length > 0 && (
        <section aria-labelledby="proximas-carreras" className="mt-20 lg:mt-24">
          <h2 id="proximas-carreras" className="[font-family:inherit] text-2xl font-medium tracking-[-0.02em] text-(--color-text) lg:text-4xl">
            Próximas carreras
          </h2>
          <div className="mt-8">
            <EventList events={next} />
          </div>
        </section>
      )}
    </EventDetail>
  );
}
