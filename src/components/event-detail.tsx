import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon, CalendarDaysIcon, Clock3Icon, ExternalLinkIcon, MapPinIcon } from "lucide-react";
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
  /** Ficha destacada dentro de una página con su propio h1 y contenedor. */
  embedded?: boolean;
  /** Contenido extra al final de la ficha (p. ej. la lista de próximas carreras en /calendario). */
  children?: ReactNode;
};

type EventWithParticipants = Omit<EventDetailProps, "title" | "participants" | "backHref" | "eyebrow" | "children" | "embedded"> & {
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
  embedded = false,
  children,
}: EventDetailProps) {
  const date = eventDate(startsAt, timeZone);
  const time = eventTimeRange(startsAt, endsAt, timeZone);
  const signupUrl = externalUrl(registrationUrl);
  // La ficha integrada respeta la jerarquía de encabezados del calendario.
  const H = embedded ? "h2" : "h1";
  const SectionHeading = embedded ? "h3" : "h2";

  return (
    <article className={`bg-(--color-background) ${font}`}>
      <div className={embedded ? "rounded-3xl border border-(--color-border) bg-(--color-surface) p-4 sm:p-6 lg:p-8" : "mx-auto w-full max-w-[1200px] px-5 pt-8 pb-12 md:px-8 lg:pt-12 lg:pb-16"}>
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
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-(--color-highlight) px-3 py-1.5 text-xs font-semibold tracking-[0.08em] text-(--color-primary-hover) uppercase">
            <span aria-hidden className="size-2 rounded-full bg-(--color-primary)" />
            {eyebrow}
          </p>
        )}
        <H className={cn(`max-w-4xl leading-[1.12] font-medium tracking-[-0.025em] text-balance text-(--color-text) ${font}`, embedded ? "text-2xl md:text-3xl" : "text-3xl md:text-4xl")}>{title}</H>

        {/* En móvil se conocen los datos y la inscripción antes de recorrer el cartel. */}
        <div className={cn("mt-5 grid min-w-0 grid-cols-1 items-start gap-6 lg:gap-x-8", photo ? "lg:grid-cols-2 lg:grid-rows-[auto_1fr]" : "max-w-3xl")}>
          <div className="min-w-0">
            <dl className="flex flex-col gap-4 rounded-2xl bg-(--color-highlight)/50 p-4 sm:p-5">
              <InfoRow label="Fecha" icon={<CalendarDaysIcon aria-hidden className="size-4" />}>
                <time dateTime={startsAt} className="first-letter:uppercase">{date.full}</time>
              </InfoRow>
              <InfoRow label="Hora" icon={<Clock3Icon aria-hidden className="size-4" />}>{time ?? "Hora por confirmar"}</InfoRow>
              <InfoRow label="Lugar" icon={<MapPinIcon aria-hidden className="size-4" />}>
                {locationName || address ? (
                  <>
                    {locationName && <span className="block">{locationName}</span>}
                    {address && <span className="mt-1 block text-sm text-(--color-text-muted)">{address}</span>}
                  </>
                ) : "Lugar por confirmar"}
              </InfoRow>
            </dl>
            {signupUrl && (
              <div className="mt-4">
                <a href={signupUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-(--color-primary-hover) px-5 py-3 text-base font-semibold text-(--color-on-primary) transition-colors hover:bg-(--color-primary-active) motion-reduce:transition-none">
                  Inscribirme<ExternalLinkIcon aria-hidden className="size-4 shrink-0" />
                  <span className="sr-only">(se abre la página del organizador en una pestaña nueva)</span>
                </a>
                <p className="mt-2 text-center text-xs leading-relaxed text-(--color-text-muted)">Inscripción y detalles en la página del organizador.</p>
              </div>
            )}
          </div>

          {photo && (
            // Proporción real de la imagen: un cartel vertical se ve completo, sin recortes.
            <div
              style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
              className="relative mx-auto w-full max-w-[380px] overflow-hidden rounded-2xl bg-(--color-highlight) lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none"
            >
              <Image src={photo.src} alt={photo.alt} fill loading="eager" sizes="(min-width: 1200px) 520px, (min-width: 1024px) 44vw, (min-width: 440px) 380px, calc(100vw - 74px)" className="object-contain" />
            </div>
          )}

          <div className="flex min-w-0 flex-col gap-6 lg:col-start-1">
            {description && (
              <section aria-labelledby="evento-descripcion">
                <SectionHeading id="evento-descripcion" className={`text-xl font-medium tracking-normal text-(--color-text) ${font}`}>
                  Sobre el evento
                </SectionHeading>
                <div className="mt-3">
                  <MarkdownBody source={description} variant="compact" />
                </div>
              </section>
            )}

            <section aria-labelledby="evento-participantes" className="border-t border-(--color-border) pt-5">
              <div className="flex flex-wrap items-baseline gap-x-3">
                <SectionHeading id="evento-participantes" className={`text-xl font-medium tracking-normal text-(--color-text) ${font}`}>
                  Participantes
                </SectionHeading>
                {participants.length > 0 && (
                  <span className="text-sm text-(--color-text-muted)">
                    {participants.length} {participants.length === 1 ? "participante" : "participantes"}
                  </span>
                )}
              </div>
              {participants.length ? (
                <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {participants.map((p) => (
                    <li key={p.slug} className="min-w-0">
                      <Avatar participant={p} />
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-base text-(--color-text-muted)">Aún no hay participantes con perfil publicado.</p>
              )}
            </section>

          </div>
        </div>
        {children}
      </div>
    </article>
  );
}

function InfoRow({ label, children, icon }: { label: string; children: ReactNode; icon: ReactNode }) {
  return (
    <div className="grid min-w-0 grid-cols-[1.25rem_minmax(0,1fr)] gap-x-2.5 gap-y-1">
      <dt className="col-span-2 flex items-center gap-2.5 text-xs font-medium text-(--color-link)">{icon}{label}</dt>
      <dd className="col-start-2 text-sm leading-relaxed text-(--color-text) [overflow-wrap:anywhere] sm:text-base">{children}</dd>
    </div>
  );
}

function Avatar({ participant: p }: { participant: EventParticipant }) {
  return (
    <Link href={p.href} aria-label={`Perfil de ${p.name}`} className="flex min-h-12 min-w-0 items-center gap-3 rounded-xl p-1 hover:bg-(--color-highlight)">
      <span className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-(--color-surface) bg-(--color-highlight) text-sm font-medium text-(--color-text)">
        {p.photo ? <Image src={p.photo.src} alt="" fill sizes="40px" className="object-cover" /> : <span aria-hidden>{initials(p.name)}</span>}
      </span>
      <span className="min-w-0 text-sm font-medium text-(--color-link) [overflow-wrap:anywhere]">{p.name}</span>
    </Link>
  );
}
