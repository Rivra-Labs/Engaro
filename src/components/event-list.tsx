import Link from "next/link";
import { ArrowUpRightIcon, Clock3Icon, MapPinIcon } from "lucide-react";
import { eventDate, eventTimeRange, TIME_ZONE } from "@/lib/format";
import { eventHref } from "@/lib/site";

type EventItem = {
  slug: string;
  name: string;
  startsAt: string;
  endsAt?: string;
  timeZone?: string;
  locationName?: string;
};

/** Fichas de eventos (fecha grande, nombre enlazado y datos); el h3 asume un h2 de sección encima. */
export function EventList({ events, variant = "default" }: { events: EventItem[]; variant?: "default" | "agenda" }) {
  if (variant === "agenda") {
    return (
      <ul aria-label="Próximos eventos" className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {events.map((e) => {
          const date = eventDate(e.startsAt, e.timeZone);
          const time = eventTimeRange(e.startsAt, e.endsAt, e.timeZone ?? TIME_ZONE);
          return (
            <li key={e.slug} className="min-w-0">
              <Link href={eventHref(e.slug)} className="group flex h-full min-w-0 items-start gap-3 rounded-2xl border border-(--color-border) bg-(--color-surface) p-4 transition-colors hover:border-(--color-primary) motion-reduce:transition-none">
                <time dateTime={e.startsAt} className="flex w-16 shrink-0 flex-col items-center rounded-xl bg-(--color-highlight) px-1 py-2 text-center text-(--color-link)">
                  <span className="sr-only">{date.full}</span>
                  <span aria-hidden className="text-2xl leading-8 font-semibold tabular-nums">{date.day}</span>
                  <span aria-hidden className="text-xs leading-4 [overflow-wrap:anywhere]">{date.monthYear}</span>
                </time>
                <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                  <h3 className="text-base leading-snug font-semibold tracking-normal text-(--color-text) [font-family:inherit] group-hover:text-(--color-link)">{e.name}</h3>
                  <p className="mt-2 flex items-start gap-1.5 text-[13px] leading-relaxed text-(--color-text-muted)"><Clock3Icon aria-hidden className="mt-0.5 size-3.5 shrink-0" /><span className="min-w-0">{time ?? "Hora por confirmar"}</span></p>
                  <p className="mt-1 flex items-start gap-1.5 text-[13px] leading-relaxed text-(--color-text-muted)"><MapPinIcon aria-hidden className="mt-0.5 size-3.5 shrink-0" /><span className="min-w-0">{e.locationName ?? "Lugar por confirmar"}</span></p>
                  <span className="mt-3 flex items-center gap-2 text-xs font-semibold text-(--color-link)">Ver evento<ArrowUpRightIcon aria-hidden className="size-3.5" /></span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    );
  }
  return (
    <ul className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-8">
      {events.map((e) => {
        const date = eventDate(e.startsAt, e.timeZone);
        const time = eventTimeRange(
          e.startsAt,
          e.endsAt,
          e.timeZone ?? TIME_ZONE,
        );
        return (
          <li key={e.slug} className="border-t border-(--color-border) pt-5">
            <p>
              <time dateTime={e.startsAt} className="flex items-baseline gap-3">
                <span className="text-5xl leading-none font-semibold tracking-tight text-(--color-primary-hover)">
                  {date.day}
                </span>
                <span className="text-sm font-medium text-(--color-text-muted) first-letter:uppercase">
                  {date.monthYear}
                </span>
              </time>
            </p>
            <h3 className="mt-4 text-xl leading-snug font-medium tracking-normal [font-family:inherit]">
              <Link
                href={eventHref(e.slug)}
                className="hover:text-(--color-link-hover) hover:underline hover:underline-offset-[0.2em]"
              >
                {e.name}
              </Link>
            </h3>
            <dl className="mt-2 space-y-1 text-sm text-(--color-text-muted)">
              <div>
                <dt className="sr-only">Fecha</dt>
                <dd className="first-letter:uppercase">{date.full}</dd>
              </div>
              {time && (
                <div>
                  <dt className="sr-only">Hora</dt>
                  <dd>{time}</dd>
                </div>
              )}
              {e.locationName && (
                <div>
                  <dt className="sr-only">Lugar</dt>
                  <dd>{e.locationName}</dd>
                </div>
              )}
            </dl>
          </li>
        );
      })}
    </ul>
  );
}
