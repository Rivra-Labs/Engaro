"use client";

import Image from "next/image";
import { Fragment, useState } from "react";
import { ArrowDownIcon, PlayIcon } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { TeamInfo } from "@/lib/data/types";

type AboutClubProps = TeamInfo["about"] & {
  headingAs?: "h1" | "h2";
  /** Alternativa a videoUrl: acción propia al pulsar el botón. */
  onPlay?: () => void;
};

const font = "[font-family:ui-sans-serif,system-ui,sans-serif]";

/** "Sobre el club": título y descripción centrados, foto panorámica con botón de video y tres métricas. Estática. */
export function AboutClub({
  headingAs: H = "h2",
  titleLines,
  description,
  imageSrc,
  imageAlt,
  videoUrl,
  videoLabel,
  videoDuration,
  metrics,
  onPlay,
}: AboutClubProps) {
  const [open, setOpen] = useState(false);
  const canPlay = Boolean(videoUrl || onPlay);

  return (
    <section aria-labelledby="club-titulo" className={`surface-dark bg-ink text-white ${font}`}>
      <div className="mx-auto w-full max-w-[1200px] px-5 py-10 md:px-8 md:py-16 lg:py-20">
        <p className="mb-4 text-xs font-semibold tracking-[0.16em] text-ink-muted uppercase md:text-center">El equipo · Proyecto Engaro</p>
        <H
          id="club-titulo"
          className={`mx-auto max-w-[896px] text-[clamp(2rem,5vw,4.5rem)] leading-[1.08] font-medium tracking-[-0.035em] text-balance md:text-center ${font}`}
        >
          {titleLines.map((line, i) => (
            <Fragment key={line}>
              {/* En escritorio, un renglón por línea; en móvil, saltos naturales. */}
              <span className="lg:block">{line}</span>
              {i < titleLines.length - 1 && " "}
            </Fragment>
          ))}
        </H>
        <p className="mx-auto mt-4 max-w-[672px] text-base leading-relaxed text-ink-muted md:text-center lg:text-lg">{description}</p>
        <a href="#contacto" className="mt-4 inline-flex min-h-11 items-center gap-3 text-sm font-medium text-white underline underline-offset-4 md:mx-auto md:flex md:w-fit">Conoce al equipo y escríbenos<ArrowDownIcon aria-hidden className="size-4" /></a>

        <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-ink-raised md:mt-8 md:aspect-video lg:aspect-[21/9]">
          {imageSrc ? (
            <Image src={imageSrc} alt={imageAlt} fill sizes="(min-width: 1200px) 1136px, (min-width: 768px) calc(100vw - 64px), calc(100vw - 40px)" loading="eager" className="object-cover object-center" />
          ) : (
            // shortcut: recuadro mientras no haya foto; configurar about.imageSrc en src/lib/data/mock.ts.
            <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-ink-raised via-ink to-ink-raised" />
          )}
          {canPlay && <div aria-hidden className="absolute inset-0 bg-ink/30" />}

          {canPlay && (
            <button
              type="button"
              onClick={() => (onPlay ? onPlay() : setOpen(true))}
              className="absolute top-1/2 left-1/2 flex h-14 w-max -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-full bg-ink py-1.5 pr-6 pl-1.5 text-left transition-colors duration-150 hover:bg-ink-raised motion-reduce:transition-none"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white transition-colors duration-150 motion-reduce:transition-none">
                <PlayIcon aria-hidden className="size-4 fill-ink text-ink" />
              </span>
              <span className="flex flex-col">
                <span className="text-sm leading-5 font-medium text-white">{videoLabel}</span>
                <span className="text-xs leading-4 text-ink-muted">{videoDuration}</span>
              </span>
            </button>
          )}
        </div>

        {metrics.length > 0 && (
          <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-white/20 pt-5 sm:gap-8 md:mt-8 md:pt-6">
            {metrics.map((m) => (
              <div key={m.value} className="min-w-0">
                <dt className="text-2xl leading-8 font-medium tracking-[-0.025em] text-white sm:text-3xl lg:text-4xl lg:leading-10">{m.value}</dt>
                <dd className="mt-1 max-w-[320px] text-xs leading-relaxed text-ink-muted [overflow-wrap:anywhere] sm:text-sm">{m.description}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      {videoUrl && (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-[calc(100%-2rem)] bg-ink p-0 pt-12 text-white ring-white/15 sm:max-w-4xl">
            <DialogTitle className="sr-only">{videoLabel}</DialogTitle>
            {/* Se monta solo al abrir: sin autoplay ni carga previa del reproductor. */}
            <div className="aspect-video w-full overflow-hidden rounded-b-xl">
              <iframe src={videoUrl} title={videoLabel} className="size-full" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            </div>
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
}
