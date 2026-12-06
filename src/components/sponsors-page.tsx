import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, HandshakeIcon } from "lucide-react";
import { initials } from "@/lib/format";
import { externalUrl } from "@/lib/url";
import { sponsorAnchor } from "@/lib/site";
import type { Sponsor, SponsorLevel } from "@/lib/data/types";

type SponsorGroup = { level: SponsorLevel; sponsors: Sponsor[] };

type SponsorsPageProps = {
  title: string;
  description: string;
  groups: SponsorGroup[];
  cta: { title: string; description: string; label: string; href: string };
};

const font = "[font-family:ui-sans-serif,system-ui,sans-serif]";

/** Patrocinadores sin jerarquía: una cuadrícula de fichas iguales (orden: nivel y luego editorial) y una invitación a patrocinar. */
export function SponsorsPage({ title, description, groups, cta }: SponsorsPageProps) {
  const sponsors = groups.flatMap((g) => g.sponsors);
  return (
    <div className={`bg-(--color-background) ${font}`}>
      <div className="mx-auto w-full max-w-[1200px] px-5 pt-8 pb-12 md:px-8 lg:pt-12 lg:pb-16">
        <header className="border-b border-(--color-border) pb-6 md:pb-8">
          <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-(--color-link) uppercase">Marcas que nos acompañan</p>
          <h1 className={`max-w-[800px] text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.035em] text-balance text-(--color-text) [overflow-wrap:anywhere] ${font}`}>{title}</h1>
          <p className="mt-4 max-w-[600px] text-base leading-relaxed text-(--color-text-muted)">{description}</p>
        </header>

        {sponsors.length === 0 ? (
          <p className="mt-6 rounded-2xl border border-(--color-border) bg-(--color-surface) p-6 text-base leading-relaxed text-(--color-text-muted)">Pronto conocerás a quienes nos acompañan.</p>
        ) : (
          <ul aria-label="Patrocinadores" className="mt-6 grid grid-cols-2 gap-3 md:mt-8 md:grid-cols-3 md:gap-5">
            {sponsors.map((s) => (
              <li key={s.id} id={sponsorAnchor(s.id)} className="min-w-0 scroll-mt-28">
                <SponsorCard sponsor={s} />
              </li>
            ))}
          </ul>
        )}

        <section
          aria-labelledby="cta-patrocinio"
          className="surface-dark mt-8 flex min-w-0 flex-col items-start gap-5 rounded-3xl bg-petroleum p-6 text-white md:mt-10 md:flex-row md:items-center md:justify-between md:p-9"
        >
          <div className="min-w-0 max-w-xl [overflow-wrap:anywhere]">
            <HandshakeIcon aria-hidden className="mb-4 size-7 text-turquoise-bright" />
            <h2 id="cta-patrocinio" className={`text-2xl leading-tight font-semibold tracking-tight text-balance md:text-3xl ${font}`}>
              {cta.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/85">{cta.description}</p>
          </div>
          <Link
            href={cta.href}
            className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-3 rounded-full bg-white px-5 py-3 text-center text-base font-semibold text-petroleum transition-colors hover:bg-(--color-highlight) motion-reduce:transition-none md:w-auto"
          >
            <span className="min-w-0 [overflow-wrap:anywhere]">{cta.label}</span>
            <ArrowRightIcon aria-hidden className="size-4 shrink-0" />
          </Link>
        </section>
      </div>
    </div>
  );
}

function SponsorCard({ sponsor: s }: { sponsor: Sponsor }) {
  const url = externalUrl(s.url);
  return (
    <article className="flex h-full min-w-0 flex-col rounded-2xl border border-(--color-border) bg-(--color-surface) p-3 sm:p-5">
      <div className="flex h-20 w-full min-w-0 items-center justify-center border-b border-(--color-border) pb-3 sm:h-28 sm:pb-4">
        {s.logo ? (
          // Decorativo: el nombre está justo debajo. Sin recorte: el logo cabe en el área conservando proporción.
          <Image
            src={s.logo.src}
            alt=""
            width={s.logo.width}
            height={s.logo.height}
            sizes="(min-width: 1024px) 220px, (min-width: 768px) 25vw, 40vw"
            className="h-auto max-h-full w-auto max-w-full object-contain"
          />
        ) : (
          // Sin logo: monograma, para no repetir el nombre completo justo encima del h3.
          <span aria-hidden className="text-3xl font-semibold tracking-[0.08em] text-(--color-text-muted)">
            {initials(s.name)}
          </span>
        )}
      </div>
      <h2 className={`mt-3 text-base leading-snug font-semibold tracking-normal text-(--color-text) [overflow-wrap:anywhere] sm:mt-4 sm:text-lg ${font}`}>{s.name}</h2>
      <p className="mt-2 text-[13px] leading-relaxed text-(--color-text-muted) [overflow-wrap:anywhere] sm:text-sm">{s.description}</p>
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex min-h-11 items-center justify-between gap-2 pt-3 text-xs font-semibold text-(--color-link) hover:text-(--color-link-hover) hover:underline hover:underline-offset-[0.2em] sm:text-sm"
        >
          Visitar sitio
          <ArrowUpRightIcon aria-hidden className="size-4 shrink-0" />
          <span className="sr-only"> de {s.name} (se abre en una pestaña nueva)</span>
        </a>
      )}
    </article>
  );
}
