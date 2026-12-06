import { UserPlusIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Photo } from "@/components/photo";
import type { TeamInfo } from "@/lib/data/types";

type CoachProfileProps = { eyebrow: string; coach: TeamInfo["coach"]; followLabel?: string };

/** Perfil tipo currículum: cabecera con cifras y una línea de tiempo que se rellena al hacer scroll. */
export function CoachProfile({ eyebrow, coach, followLabel = "Seguir" }: CoachProfileProps) {
  return (
    <section aria-labelledby="entrenador-titulo" className="mx-auto w-full max-w-[1200px] px-5 py-10 [font-family:ui-sans-serif,system-ui,sans-serif] md:px-8 md:py-16 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-12">
      <header className="min-w-0 lg:sticky lg:top-28">
        <p className="text-xs font-semibold tracking-[0.16em] text-link uppercase">{eyebrow}</p>
        <div className="mt-5 flex items-center gap-4 lg:flex-col lg:items-start">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl ring-1 ring-border sm:size-28 lg:size-36">
          <Photo image={coach.photo} sizes="(min-width: 1024px) 144px, (min-width: 640px) 112px, 80px" label="Foto" />
        </div>
        <div className="min-w-0">
        <h2 id="entrenador-titulo" className="text-2xl font-semibold tracking-tight text-balance text-petroleum [font-family:inherit] sm:text-3xl">
          {coach.name}
        </h2>
        <p className="mt-1 text-sm font-medium text-muted-foreground sm:text-base">{coach.role}</p>
        </div>
        </div>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground">{coach.bio}</p>

        {(coach.stats.length > 0 || coach.followUrl) && (
          <div className="mt-5 flex w-full flex-col items-start gap-4">
            {coach.stats.length > 0 && (
              <dl className="grid w-full grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-card py-4">
                {coach.stats.map((s) => (
                  <div key={s.label} className="flex min-w-0 flex-col-reverse items-center justify-end gap-1 px-2 text-center sm:px-4">
                    <dt className="text-xs leading-tight text-muted-foreground sm:text-sm">{s.label}</dt>
                    <dd className="text-2xl font-semibold text-petroleum sm:text-3xl">{s.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {coach.followUrl && (
              <a href={coach.followUrl} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "outline" }), "min-h-11 w-full rounded-full px-6 sm:w-auto")}>
                <UserPlusIcon aria-hidden />
                {followLabel}
                <span className="sr-only"> a {coach.name} (se abre en una pestaña nueva)</span>
              </a>
            )}
          </div>
        )}
      </header>

      {coach.career.length > 0 && (
        <div className="mt-8 min-w-0 border-t border-border pt-6 lg:mt-0 lg:border-t-0 lg:pt-0">
          <h3 className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase [font-family:inherit]">
            Trayectoria
          </h3>
          {/* Columnas: fecha (11rem) | gap (2rem) | punto | contenido; en móvil y en lg (columna estrecha) la fecha sube al contenido. La línea se alinea al centro del punto. */}
          <ol className="relative mt-6">
            <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-0.5 bg-border md:max-lg:left-[calc(13rem+7px)]" />
            <span aria-hidden className="scroll-progress absolute top-2 bottom-2 left-[7px] w-0.5 bg-primary md:max-lg:left-[calc(13rem+7px)]" />
            {coach.career.map((job) => (
              <li
                key={job.company + job.period}
                className="relative grid grid-cols-[1rem_minmax(0,1fr)] gap-x-3 pb-7 last:pb-0 md:max-lg:grid-cols-[11rem_1rem_minmax(0,1fr)] md:max-lg:gap-x-8"
              >
                <p className="hidden pt-0.5 text-right text-sm font-semibold tracking-wide text-muted-foreground md:max-lg:block">
                  {job.period}
                </p>
                <span aria-hidden className="scroll-dot relative z-10 mt-1.5 size-4 rounded-full border-4 border-primary bg-card" />
                <div>
                  <p className="text-sm font-semibold tracking-wide text-muted-foreground md:max-lg:hidden">{job.period}</p>
                  <h4 className="mt-1 text-lg font-semibold text-foreground md:max-lg:mt-0">{job.company}</h4>
                  <p className="mt-0.5 text-sm font-medium text-link">{job.role}</p>
                  <p className="text-sm text-muted-foreground">{job.location}</p>
                  {job.description && <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground">{job.description}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
