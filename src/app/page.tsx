import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import { Photo } from "@/components/photo";
import { buttonVariants } from "@/components/ui/button";
import { AthleteCarousel } from "@/components/home/athlete-carousel";
import { CountUp } from "@/components/home/count-up";
import { HeroVideo } from "@/components/home/hero-video";
import { EventList } from "@/components/event-list";
import { getEvents, getFeaturedAthletes, getNews, getResultHighlights, getSponsorGroups, getTeamInfo } from "@/lib/data";
import { toNewsCard } from "@/lib/news";
import { athleteHref, categoryOptions, joinCta, specialtyOptions, sponsorHref } from "@/lib/site";
import { cn } from "@/lib/utils";

// Portada (RF-01): solo extractos de las vistas existentes, con sus mismas fuentes y URLs de detalle.
// Un bloque sin contenido publicable no se renderiza (ni encabezado ni enlace).
export default async function Home() {
  // shortcut: "ahora" se fija al compilar (demo estática); hay que recompilar para que avancen eventos y cifras.
  const now = new Date();
  const [{ hero }, { upcoming }, news, highlights, athletes, sponsorGroups] = await Promise.all([
    getTeamInfo(),
    getEvents(now),
    getNews(now),
    getResultHighlights(now),
    getFeaturedAthletes(),
    getSponsorGroups(),
  ]);
  const events = upcoming.slice(0, 3);
  const latest = news.slice(0, 3).map(toNewsCard);
  const label = (options: { id: string; label: string }[], id: string) => options.find((o) => o.id === id)?.label ?? id;

  return (
    <div className="flex flex-col gap-9 bg-(--color-background) pb-10 text-(--color-text) [font-family:ui-sans-serif,system-ui,sans-serif] md:gap-14 md:pb-16">
      <Hero {...hero} />

      {events.length > 0 && (
        <Section id="proximos-eventos" title="Próximos eventos" link={{ label: "Ver calendario", href: "/calendario/" }}>
          <EventList events={events} variant="agenda" />
        </Section>
      )}

      {latest.length > 0 && (
        <Section id="noticias-del-club" title="Noticias del club" link={{ label: "Ver noticias", href: "/noticias/" }}>
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-5">
            {latest.map((n) => (
              <li key={n.slug} className="min-w-0">
                <article className={cn("h-full rounded-2xl border border-(--color-border) bg-(--color-surface) p-3 md:p-4", n.cover && "grid grid-cols-[5rem_minmax(0,1fr)] items-start gap-3 sm:grid-cols-[7rem_minmax(0,1fr)] md:block")}>
                  {n.cover && (
                    // Fuera del orden de tabulación, como en el listado: el título enlaza a la misma noticia.
                    <Link href={n.href} tabIndex={-1} aria-hidden className="relative block aspect-square overflow-hidden rounded-xl bg-(--color-highlight) md:mb-4 md:aspect-[16/10]">
                      <Photo image={n.cover} sizes="(min-width: 1200px) 330px, (min-width: 768px) 28vw, (min-width: 640px) 112px, 80px" />
                    </Link>
                  )}
                  <div className="min-w-0">
                  <p className="text-xs leading-relaxed text-(--color-text-muted)">
                    {n.categoryLabel} · <time dateTime={n.publishedAt}>{n.dateLabel}</time>
                  </p>
                  <h3 className="mt-1 text-base leading-snug font-semibold tracking-normal [font-family:inherit] md:text-lg">
                    <Link href={n.href} className="inline-flex min-h-11 items-center hover:text-(--color-link-hover) hover:underline hover:underline-offset-[0.2em]">
                      {n.title}
                    </Link>
                  </h3>
                  <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-(--color-text-muted) md:line-clamp-3">{n.excerpt}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {highlights && (
        <Section id="logros" title="Logros y resultados" link={{ label: "Ver resultados", href: "/resultados/" }}>
          <dl className="grid grid-cols-3 gap-2 sm:gap-4">
            {highlights.metrics.map((m) => (
              <div key={m.label} className="flex min-w-0 flex-col-reverse justify-end gap-2 rounded-2xl border border-(--color-border) bg-(--color-surface) px-3 py-4 sm:px-5 sm:py-6">
                <dt className="text-xs leading-relaxed text-(--color-text-muted) [overflow-wrap:anywhere] sm:text-sm">{m.label}</dt>
                <dd className="text-3xl leading-none font-semibold tracking-tight text-petroleum sm:text-5xl [overflow-wrap:anywhere]">
                  <CountUp value={m.value} />
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-(--color-text-muted)">
            {highlights.cutoff && <>Datos al {highlights.cutoff}. </>}
            {highlights.source}
          </p>
        </Section>
      )}

      {athletes.length > 0 && (
        <Section id="atletas-destacados" title="Atletas destacados" link={{ label: "Ver atletas", href: "/atletas/" }}>
          <AthleteCarousel
            label="Atletas destacados"
            athletes={athletes.slice(0, 4).map((a) => ({
              slug: a.slug,
              name: a.name,
              href: athleteHref(a.slug),
              photo: a.photo,
              specialty: a.specialties.map((s) => label(specialtyOptions, s)).join(", "),
              category: label(categoryOptions, a.category),
            }))}
          />
        </Section>
      )}

      {sponsorGroups.length > 0 && (
        <Section id="nos-acompanan" title="Nos acompañan" link={{ label: "Ver patrocinadores", href: "/patrocinadores/" }}>
          {/* Una sola fila sin niveles ni fondos; el orden (nivel y luego editorial) viene de getSponsorGroups. */}
          <ul className="grid grid-cols-2 items-center gap-3 md:flex md:flex-wrap md:justify-center md:gap-x-10 md:gap-y-5">
            {sponsorGroups.flatMap(({ sponsors }) => sponsors).map((s) => (
              <li key={s.id} className="min-w-0">
                <Link href={sponsorHref(s.id)} className="flex min-h-16 min-w-0 items-center justify-center rounded-xl px-2 transition-opacity duration-200 hover:opacity-80 motion-reduce:transition-none">
                  {s.logo ? (
                    <Image src={s.logo.src} alt={s.logo.alt} width={s.logo.width} height={s.logo.height} sizes="160px" className="h-12 w-auto max-w-full object-contain md:h-14 md:max-w-[180px]" />
                  ) : (
                    <span className="text-center text-sm font-semibold text-(--color-text) [overflow-wrap:anywhere] sm:text-base">{s.name}</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <section aria-labelledby="cta-unete" className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <div className="flex flex-col items-start gap-5 rounded-3xl bg-(--color-highlight) p-6 text-(--color-text) md:flex-row md:items-center md:justify-between md:p-9">
          <div className="max-w-xl">
            <h2 id="cta-unete" className="text-[28px] leading-tight font-semibold tracking-tight [font-family:inherit] md:text-4xl">
              Tu próximo kilómetro empieza aquí.
            </h2>
            <p className="mt-3 text-base leading-relaxed">Conoce cómo integrarte y empieza a compartir entrenamientos con Engaro.</p>
          </div>
          <Link href={joinCta.href} className={cn(buttonVariants({ size: "lg" }), "min-h-12 w-full shrink-0 rounded-full bg-(--color-primary-hover) px-6 text-base md:w-auto")}>
            Quiero unirme
            <ArrowRightIcon aria-hidden className="size-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function Section({ id, title, link, children }: { id: string; title: string; link: { label: string; href: string }; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 md:mb-6">
        <h2 id={id} className="text-2xl leading-tight font-semibold tracking-tight [font-family:inherit] md:text-3xl">
          {title}
        </h2>
        <Link href={link.href} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-(--color-link) hover:text-(--color-link-hover) hover:underline hover:underline-offset-[0.2em]">
          {link.label}
          <ArrowUpRightIcon aria-hidden className="size-4 shrink-0" />
        </Link>
      </div>
      {children}
    </section>
  );
}

type HeroProps = Awaited<ReturnType<typeof getTeamInfo>>["hero"];

/** Mensaje y acciones antes de la fotografía en móvil; dos columnas en escritorio. */
function Hero({ titleLines, intro, photo, videoSrc }: HeroProps) {
  let word = 0;
  return (
    <section aria-labelledby="inicio-titulo" className="mx-auto w-full max-w-[1200px] px-5 pt-5 md:px-8 md:pt-8">
      <div className="surface-dark grid grid-cols-1 overflow-hidden rounded-3xl bg-petroleum text-white md:grid-cols-2">
          <div className="min-w-0 p-6 md:self-center md:p-7 lg:p-10">
            <p className="mb-4 text-xs font-semibold tracking-[0.14em] text-white/80 uppercase">Proyecto Engaro · Calkiní</p>
            <h1 id="inicio-titulo" className="text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance [font-family:inherit]">
              {/* Un solo nombre accesible; las palabras animadas quedan ocultas a lectores de pantalla. */}
              <span className="sr-only">{titleLines.join(" ")}</span>
              <span aria-hidden>
                {titleLines.map((line) => (
                  <span key={line} className="block">
                    {line.split(" ").map((w, i) => (
                      <span key={i}>
                        {i > 0 && " "}
                        <span className="stagger-word max-w-full [overflow-wrap:anywhere]" style={{ animationDelay: `${word++ * 70}ms` }}>
                          {w}
                        </span>
                      </span>
                    ))}
                  </span>
                ))}
              </span>
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/85">{intro}</p>
            <div className="mt-5 flex flex-col items-stretch gap-2 sm:items-start">
              <Link href={joinCta.href} className={cn(buttonVariants({ size: "lg" }), "h-auto min-h-12 rounded-full bg-white px-5 py-3 text-center text-base font-semibold whitespace-normal text-petroleum hover:bg-(--color-highlight)")}>
                Únete al equipo
                <ArrowRightIcon aria-hidden className="size-4" />
              </Link>
              <Link
                href="/equipo/"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium text-white underline underline-offset-4 hover:bg-white/10"
              >
                Conoce al equipo
              </Link>
            </div>
          </div>
        <div className="relative aspect-[16/10] min-w-0 md:aspect-auto md:min-h-[420px]">
          <Photo image={photo} priority sizes="(min-width: 1200px) 568px, (min-width: 768px) calc((100vw - 64px) / 2), calc(100vw - 40px)" label="Foto del club" />
          {videoSrc && <HeroVideo src={videoSrc} />}
        </div>
      </div>
    </section>
  );
}
