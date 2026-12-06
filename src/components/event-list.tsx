import Link from "next/link";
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
export function EventList({ events }: { events: EventItem[] }) {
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
