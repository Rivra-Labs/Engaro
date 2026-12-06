"use client";

import Image from "next/image";
import { Fragment, useState } from "react";
import { PlayIcon } from "lucide-react";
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
      <div className="mx-auto w-full max-w-[1400px] px-4 py-24 md:px-6 lg:px-8 lg:py-32">
        <H
          id="club-titulo"
          className={`mx-auto max-w-[896px] text-center text-4xl leading-[1.04] font-medium tracking-[-0.025em] md:text-5xl lg:text-7xl ${font}`}
        >
          {titleLines.map((line, i) => (
            <Fragment key={line}>
              {/* En escritorio, un renglón por línea; en móvil, saltos naturales. */}
              <span className="lg:block">{line}</span>
              {i < titleLines.length - 1 && " "}
            </Fragment>
          ))}
        </H>
        <p className="mx-auto mt-6 max-w-[672px] text-center text-base leading-relaxed text-ink-muted lg:text-lg">{description}</p>

        <div className="relative mt-12 aspect-video w-full overflow-hidden rounded-3xl bg-ink-raised lg:mt-16 lg:aspect-[21/9]">
          {imageSrc ? (
            <Image src={imageSrc} alt={imageAlt} fill sizes="(min-width: 1400px) 1336px, 100vw" className="object-cover object-center" />
          ) : (
            // shortcut: recuadro mientras no haya foto; configurar about.imageSrc en src/lib/data/mock.ts.
            <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-ink-raised via-ink to-ink-raised" />
          )}
          <div aria-hidden className="absolute inset-0 bg-ink/30" />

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
          <dl className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 lg:mt-14">
            {metrics.map((m) => (
              <div key={m.value}>
                <dt className="text-3xl leading-9 font-medium tracking-[-0.025em] text-white lg:text-4xl lg:leading-10">{m.value}</dt>
                <dd className="mt-2 max-w-[320px] text-sm leading-[22.75px] text-ink-muted">{m.description}</dd>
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
