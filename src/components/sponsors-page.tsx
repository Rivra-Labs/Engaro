import Image from "next/image";
import Link from "next/link";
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
      {/* Móvil: título, fichas, invitación. lg: título e invitación en una fila y las fichas debajo a 3 columnas. */}
      <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 px-5 pt-12 pb-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-x-12 lg:px-8 lg:pt-16">
        <header className="text-center lg:col-start-1 lg:row-start-1 lg:text-left">
          <h1 className={`text-[32px] leading-tight font-semibold tracking-[-0.02em] text-(--color-text) lg:text-[40px] ${font}`}>{title}</h1>
          <p className="mt-3 text-base leading-normal text-(--color-text-muted)">{description}</p>
        </header>

        {sponsors.length === 0 ? (
          <p className="mt-10 text-center text-base text-(--color-text-muted) lg:col-span-2 lg:row-start-2">Pronto conocerás a quienes nos acompañan.</p>
        ) : (
          <ul aria-label="Patrocinadores" className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-2 lg:row-start-2 lg:grid-cols-3">
            {sponsors.map((s) => (
              <li key={s.id} id={sponsorAnchor(s.id)}>
                <SponsorCard sponsor={s} />
              </li>
            ))}
          </ul>
        )}

        <section
          aria-labelledby="cta-patrocinio"
          className="mt-12 border-t border-(--color-border) py-8 text-center lg:col-start-2 lg:row-start-1 lg:mt-0 lg:flex lg:items-center lg:gap-6 lg:rounded-2xl lg:border lg:bg-(--color-surface) lg:px-6 lg:py-5 lg:text-left"
        >
          <div>
            <h2 id="cta-patrocinio" className={`text-[22px] leading-tight font-semibold tracking-normal text-(--color-text) lg:text-lg ${font}`}>
              {cta.title}
            </h2>
            <p className="mt-2 text-base leading-normal text-(--color-text-muted) lg:mt-1 lg:text-sm">{cta.description}</p>
          </div>
          <Link
            href={cta.href}
            className="mt-5 inline-flex min-h-11 shrink-0 items-center rounded-full bg-(--color-primary) px-6 text-sm font-medium text-(--color-on-primary) hover:bg-(--color-primary-hover) active:bg-(--color-primary-active) lg:mt-0"
          >
            {cta.label}
          </Link>
        </section>
      </div>
    </div>
  );
}

function SponsorCard({ sponsor: s }: { sponsor: Sponsor }) {
  const url = externalUrl(s.url);
  return (
    <article className="flex h-full flex-col items-center rounded-lg border border-(--color-border) bg-(--color-surface) p-6 text-center">
      <div className="flex h-24 w-full items-center justify-center">
        {s.logo ? (
          // Decorativo: el nombre está justo debajo. Sin recorte: el logo cabe en el área conservando proporción.
          <Image
            src={s.logo.src}
            alt=""
            width={s.logo.width}
            height={s.logo.height}
            sizes="200px"
            className="h-auto max-h-full w-auto max-w-[200px] object-contain"
          />
        ) : (
          // Sin logo: monograma, para no repetir el nombre completo justo encima del h3.
          <span aria-hidden className="text-3xl font-semibold tracking-[0.08em] text-(--color-text-muted)">
            {initials(s.name)}
          </span>
        )}
      </div>
      <h3 className={`mt-4 text-lg leading-snug font-semibold tracking-normal text-(--color-text) ${font}`}>{s.name}</h3>
      <p className="mt-2 text-[15px] leading-normal text-(--color-text-muted)">{s.description}</p>
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex min-h-11 items-center pt-3 text-sm text-(--color-link) underline underline-offset-[0.2em] hover:text-(--color-link-hover)"
        >
          Visitar sitio web
          <span className="sr-only"> de {s.name} (se abre en una pestaña nueva)</span>
        </a>
      )}
    </article>
  );
}
