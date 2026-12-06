import { UserPlusIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Photo } from "@/components/photo";
import type { TeamInfo } from "@/lib/data/types";

type CoachProfileProps = { eyebrow: string; coach: TeamInfo["coach"]; followLabel?: string };

/** Perfil tipo currículum: cabecera con cifras y una línea de tiempo que se rellena al hacer scroll. */
export function CoachProfile({ eyebrow, coach, followLabel = "Seguir" }: CoachProfileProps) {
  return (
    <section aria-labelledby="entrenador-titulo" className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 sm:py-20 lg:grid lg:max-w-6xl lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-16">
      <header className="flex flex-col items-center text-center lg:sticky lg:top-28 lg:items-start lg:text-left">
        <p className="text-sm font-semibold tracking-[0.2em] text-gold-text uppercase">{eyebrow}</p>
        <div className="relative mt-6 size-28 overflow-hidden rounded-full ring-4 ring-card shadow-xl sm:size-36 lg:mt-5">
          <Photo image={coach.photo} sizes="144px" label="Foto" />
        </div>
        <h2 id="entrenador-titulo" className="mt-5 text-4xl text-balance text-petroleum sm:text-6xl">
          {coach.name}
        </h2>
        <p className="mt-1 text-lg font-semibold text-foreground sm:text-xl">{coach.role}</p>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">{coach.bio}</p>

        {(coach.stats.length > 0 || coach.followUrl) && (
          <div className="mt-8 flex w-full flex-col items-center gap-6 sm:w-auto lg:w-full lg:items-start">
            {coach.stats.length > 0 && (
              <dl className="grid w-full grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-card py-4 sm:w-auto lg:w-full">
                {coach.stats.map((s) => (
                  <div key={s.label} className="flex flex-col-reverse items-center justify-end gap-1 px-3 sm:px-8 lg:px-3">
                    <dt className="text-xs leading-tight text-muted-foreground sm:text-sm">{s.label}</dt>
                    <dd className="font-heading text-4xl text-petroleum sm:text-5xl">{s.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {coach.followUrl && (
              <a href={coach.followUrl} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants(), "rounded-full px-6")}>
                <UserPlusIcon aria-hidden />
                {followLabel}
                <span className="sr-only"> a {coach.name} (se abre en una pestaña nueva)</span>
              </a>
            )}
          </div>
        )}
      </header>

      {coach.career.length > 0 && (
        <div className="mt-14 sm:mt-20 lg:mt-0">
          <h3 className="text-center font-sans text-sm font-semibold lg:text-left tracking-[0.2em] text-muted-foreground uppercase">
            Trayectoria
          </h3>
          {/* Columnas: fecha (11rem) | gap (2rem) | punto | contenido; en móvil y en lg (columna estrecha) la fecha sube al contenido. La línea se alinea al centro del punto. */}
          <ol className="relative mt-10 lg:mt-8">
            <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-0.5 bg-border md:max-lg:left-[calc(13rem+7px)]" />
            <span aria-hidden className="scroll-progress absolute top-2 bottom-2 left-[7px] w-0.5 bg-primary md:max-lg:left-[calc(13rem+7px)]" />
            {coach.career.map((job) => (
              <li
                key={job.company + job.period}
                className="scroll-reveal relative grid grid-cols-[1rem_minmax(0,1fr)] gap-x-5 pb-12 last:pb-0 md:max-lg:grid-cols-[11rem_1rem_minmax(0,1fr)] md:max-lg:gap-x-8"
              >
                <p className="hidden pt-0.5 text-right text-sm font-semibold tracking-wide text-muted-foreground md:max-lg:block">
                  {job.period}
                </p>
                <span aria-hidden className="scroll-dot relative z-10 mt-1.5 size-4 rounded-full border-4 border-primary bg-card" />
                <div>
                  <p className="text-sm font-semibold tracking-wide text-muted-foreground md:max-lg:hidden">{job.period}</p>
                  <h4 className="mt-1 text-2xl font-semibold text-foreground md:max-lg:mt-0">{job.company}</h4>
                  <p className="mt-0.5 text-lg font-semibold text-link">{job.role}</p>
                  <p className="text-sm text-muted-foreground">{job.location}</p>
                  {job.description && <p className="mt-3 max-w-prose leading-relaxed text-muted-foreground">{job.description}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
