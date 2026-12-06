import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon, ExternalLinkIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { MarkdownBody } from "@/components/markdown-body";
import { eventDate, eventTimeRange, initials, TIME_ZONE } from "@/lib/format";
import { externalUrl } from "@/lib/url";
import { athleteHref } from "@/lib/site";
import type { Image as ImageData } from "@/lib/data/types";

export type EventParticipant = { slug: string; name: string; href: string; photo?: ImageData };

type EventDetailProps = {
  title: string;
  startsAt: string;
  endsAt?: string;
  timeZone?: string;
  locationName?: string;
  address?: string;
  description?: string;
  photo?: ImageData;
  /** Ya filtrados: solo atletas con perfil publicado. */
  participants: EventParticipant[];
  registrationUrl?: string;
  /** Sin backHref no se muestra "Volver a eventos" (p. ej. en /calendario, que ya es el calendario). */
  backHref?: string;
  /** Etiqueta sobre el título, p. ej. "Próxima carrera". */
  eyebrow?: string;
  /** Contenido extra al final de la ficha (p. ej. la lista de próximas carreras en /calendario). */
  children?: ReactNode;
};

type EventWithParticipants = Omit<EventDetailProps, "title" | "participants" | "backHref" | "eyebrow" | "children"> & {
  name: string;
  participants: { slug: string; name: string; photo?: ImageData }[];
};

/** Props de la ficha a partir de un evento de getEvent/getEvents (participantes ya filtrados a publicados). */
export const eventDetailProps = (e: EventWithParticipants) => ({
  title: e.name,
  startsAt: e.startsAt,
  endsAt: e.endsAt,
  timeZone: e.timeZone,
  locationName: e.locationName,
  address: e.address,
  description: e.description,
  photo: e.photo,
  // Misma ruta de perfil que usa el directorio de atletas.
  participants: e.participants.map((a) => ({ slug: a.slug, name: a.name, href: athleteHref(a.slug), photo: a.photo })),
  registrationUrl: e.registrationUrl,
});

const font = "[font-family:ui-sans-serif,system-ui,sans-serif]";

/** Ficha de un evento: fecha destacada, foto, datos, descripción, participantes y CTA de inscripción externa. */
export function EventDetail({
  title,
  startsAt,
  endsAt,
  timeZone = TIME_ZONE,
  locationName,
  address,
  description,
  photo,
  participants,
  registrationUrl,
  backHref,
  eyebrow,
  children,
}: EventDetailProps) {
  const date = eventDate(startsAt, timeZone);
  const time = eventTimeRange(startsAt, endsAt, timeZone);
  const signupUrl = externalUrl(registrationUrl);
  // Sin foto, el contenido ocupa más columnas en vez de dejar un hueco.
  const side = photo ? "lg:col-span-4" : "lg:col-span-8";

  return (
    <article className={`bg-(--color-background) ${font}`}>
      <div className="mx-auto w-full max-w-[1400px] px-4 pt-12 pb-24 md:px-6 lg:px-8 lg:pt-16 lg:pb-32">
        {backHref && (
          <Link
            href={backHref}
            className="mb-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-(--color-link) hover:text-(--color-link-hover) hover:underline hover:underline-offset-[0.2em]"
          >
            <ArrowLeftIcon aria-hidden className="size-4" />
            Volver al calendario
          </Link>
        )}
        {eyebrow && (
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-(--color-highlight) px-4 py-1.5 text-sm font-semibold tracking-[0.12em] text-(--color-primary-hover) uppercase">
            <span aria-hidden className="size-2 rounded-full bg-(--color-primary)" />
            {eyebrow}
          </p>
        )}
        <h1 className={`max-w-4xl text-3xl leading-[1.08] font-medium tracking-[-0.025em] text-(--color-text) lg:text-5xl ${font}`}>{title}</h1>

        {/* Una sola instancia de cada bloque; en móvil el orden es fecha, foto, datos, participantes y CTA. */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
          <p className={cn("text-(--color-text)", side)}>
            <time dateTime={startsAt}>
              <span className="sr-only">{date.full}</span>
              <span aria-hidden className="block text-5xl leading-none font-medium tracking-[-0.025em] lg:text-7xl">
                {date.day}
              </span>
              <span aria-hidden className="mt-2 block text-xl lg:text-2xl">
                {date.monthYear}
              </span>
            </time>
          </p>

          {photo && (
            // Proporción real de la imagen: un cartel vertical se ve completo, sin recortes.
            <div
              style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
              className="relative overflow-hidden rounded-2xl bg-(--color-highlight) lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-start"
            >
              <Image src={photo.src} alt={photo.alt} fill priority sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
            </div>
          )}

          <div className={cn("flex flex-col", side)}>
            <dl className="flex flex-col gap-4 rounded-2xl border border-(--color-border) bg-(--color-surface) p-6">
              <InfoRow label="Fecha">
                <span className="first-letter:uppercase">{date.full}</span>
              </InfoRow>
              <InfoRow label="Hora">{time ?? "Hora por confirmar"}</InfoRow>
              <InfoRow label="Lugar">
                {locationName || address ? (
                  <>
                    {locationName && <span className="block">{locationName}</span>}
                    {address && <span className="block text-sm text-(--color-text-muted)">{address}</span>}
                  </>
                ) : (
                  "Lugar por confirmar"
                )}
              </InfoRow>
            </dl>

            {description && (
              <section aria-labelledby="evento-descripcion" className="mt-10">
                <h2 id="evento-descripcion" className={`text-xl font-medium tracking-normal text-(--color-text) ${font}`}>
                  Sobre el evento
                </h2>
                <div className="mt-3">
                  <MarkdownBody source={description} variant="compact" />
                </div>
              </section>
            )}

            <section aria-labelledby="evento-participantes" className="mt-10">
              <div className="flex flex-wrap items-baseline gap-x-3">
                <h2 id="evento-participantes" className={`text-xl font-medium tracking-normal text-(--color-text) ${font}`}>
                  Participantes
                </h2>
                {participants.length > 0 && (
                  <span className="text-sm text-(--color-text-muted)">
                    {participants.length} {participants.length === 1 ? "participante" : "participantes"}
                  </span>
                )}
              </div>
              {participants.length ? (
                <ul className="mt-4 flex flex-wrap gap-y-3 pl-2">
                  {participants.map((p) => (
                    <li key={p.slug} className="-ml-2">
                      <Avatar participant={p} />
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-base text-(--color-text-muted)">Aún no hay participantes con perfil publicado.</p>
              )}
            </section>

            {signupUrl && (
              <section aria-labelledby="evento-inscripcion" className="mt-8 rounded-2xl bg-(--color-highlight) p-6">
                <h2 id="evento-inscripcion" className={`text-lg font-medium tracking-normal text-(--color-text) ${font}`}>
                  ¿Te unes a la salida?
                </h2>
                <p className="mt-2 text-base leading-relaxed text-(--color-text-muted)">
                  Consulta los detalles y completa tu inscripción en la página del organizador.
                </p>
                <a
                  href={signupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-(--color-primary) px-6 text-sm font-medium text-(--color-on-primary) transition-colors duration-150 hover:bg-(--color-primary-hover) active:bg-(--color-primary-active) motion-reduce:transition-none"
                >
                  Inscribirme
                  <ExternalLinkIcon aria-hidden className="size-4" />
                  <span className="sr-only">(se abre la página del organizador en una pestaña nueva)</span>
                </a>
              </section>
            )}
          </div>
        </div>
        {children}
      </div>
    </article>
  );
}

function InfoRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-1 sm:grid-cols-[5rem_1fr] sm:gap-4">
      <dt className="text-sm leading-6 text-(--color-text-muted)">{label}</dt>
      <dd className="text-base leading-6 text-(--color-text)">{children}</dd>
    </div>
  );
}

function Avatar({ participant: p }: { participant: EventParticipant }) {
  return (
    // relative + z al enfocar/pasar el cursor: el contorno de foco y el tooltip quedan por encima del avatar vecino.
    <Link href={p.href} aria-label={`Perfil de ${p.name}`} className="group relative block rounded-full hover:z-10 focus-visible:z-10">
      <span className="relative flex size-12 items-center justify-center overflow-hidden rounded-full border-2 border-(--color-surface) bg-(--color-highlight) text-sm font-medium text-(--color-text)">
        {p.photo ? <Image src={p.photo.src} alt="" fill sizes="48px" className="object-cover" /> : <span aria-hidden>{initials(p.name)}</span>}
      </span>
      {/* Tooltip visual; el nombre accesible ya está en aria-label. */}
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 rounded-md bg-(--color-text) px-2 py-1 text-xs whitespace-nowrap text-(--color-surface) opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
      >
        {p.name}
      </span>
    </Link>
  );
}
