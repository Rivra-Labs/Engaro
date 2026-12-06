import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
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
  const [{ brand, hero }, { upcoming }, news, highlights, athletes, sponsorGroups] = await Promise.all([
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
    <div className="flex flex-col gap-12 bg-(--color-background) pb-12 text-(--color-text) [font-family:ui-sans-serif,system-ui,sans-serif] md:gap-[72px] md:pb-[72px]">
      <Hero {...hero} logo={brand.logo} />

      {events.length > 0 && (
        <Section id="proximos-eventos" title="Próximos eventos" link={{ label: "Ver calendario", href: "/calendario/" }}>
          <EventList events={events} />
        </Section>
      )}

      {latest.length > 0 && (
        <Section id="noticias-del-club" title="Noticias del club" link={{ label: "Todas las noticias", href: "/noticias/" }}>
          <ul className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {latest.map((n) => (
              <li key={n.slug}>
                <article>
                  {n.cover && (
                    // Fuera del orden de tabulación, como en el listado: el título enlaza a la misma noticia.
                    <Link href={n.href} tabIndex={-1} aria-hidden className="relative mb-4 block aspect-[16/10] overflow-hidden rounded-2xl bg-(--color-highlight)">
                      <Photo image={n.cover} sizes="(min-width: 1200px) 370px, (min-width: 768px) 31vw, 100vw" />
                    </Link>
                  )}
                  <p className="text-sm text-(--color-text-muted)">
                    {n.categoryLabel} · <time dateTime={n.publishedAt}>{n.dateLabel}</time>
                  </p>
                  <h3 className="mt-2 text-xl leading-snug font-medium tracking-normal [font-family:inherit]">
                    <Link href={n.href} className="hover:text-(--color-link-hover) hover:underline hover:underline-offset-[0.2em]">
                      {n.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-3 text-base leading-relaxed text-(--color-text-muted)">{n.excerpt}</p>
                </article>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {highlights && (
        <Section id="logros" title="Logros y resultados" link={{ label: "Ver resultados", href: "/resultados/" }}>
          <dl className="grid grid-cols-1 divide-y divide-(--color-border) border-y border-(--color-border) sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {highlights.metrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse gap-2 py-6 sm:px-6 sm:py-8 sm:first:pl-0">
                <dt className="text-base text-(--color-text-muted)">{m.label}</dt>
                <dd className="text-6xl leading-none font-semibold tracking-tight lg:text-7xl">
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
        <Section id="atletas-destacados" title="Atletas destacados" link={{ label: "Conoce a los atletas", href: "/atletas/" }}>
          <AthleteCarousel
            label="Atletas destacados"
            athletes={athletes.map((a) => ({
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
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-14">
            {sponsorGroups.flatMap(({ sponsors }) => sponsors).map((s) => (
              <li key={s.id}>
                <Link href={sponsorHref(s.id)} className="flex min-h-11 items-center rounded-md transition-opacity duration-200 hover:opacity-80">
                  {s.logo ? (
                    <Image src={s.logo.src} alt={s.logo.alt} width={s.logo.width} height={s.logo.height} sizes="160px" className="h-12 w-auto max-w-[140px] object-contain md:h-14 md:max-w-[180px]" />
                  ) : (
                    <span className="text-base font-semibold text-(--color-text)">{s.name}</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <section aria-labelledby="cta-unete" className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <div className="flex flex-col items-start gap-6 rounded-3xl bg-(--color-highlight) px-6 py-10 text-(--color-text) md:flex-row md:items-center md:justify-between md:px-12 md:py-12">
          <div className="max-w-xl">
            <h2 id="cta-unete" className="text-[28px] leading-tight font-semibold tracking-tight [font-family:inherit] md:text-4xl">
              Tu próximo kilómetro empieza aquí.
            </h2>
            <p className="mt-3 text-base leading-relaxed">Conoce cómo integrarte y empieza a compartir entrenamientos con Engaro.</p>
          </div>
          <Link href={joinCta.href} className={cn(buttonVariants({ size: "lg" }), "rounded-full px-6")}>
            Quiero unirme
          </Link>
        </div>
      </section>
    </div>
  );
}

function Section({ id, title, link, children }: { id: string; title: string; link: { label: string; href: string }; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 md:mb-8">
        <h2 id={id} className="text-[28px] leading-tight font-semibold tracking-tight [font-family:inherit] md:text-4xl">
          {title}
        </h2>
        <Link href={link.href} className="inline-flex min-h-11 items-center text-base font-medium text-(--color-link) underline underline-offset-[0.2em] hover:text-(--color-link-hover)">
          {link.label}
        </Link>
      </div>
      {children}
    </section>
  );
}

type HeroProps = Awaited<ReturnType<typeof getTeamInfo>>["hero"] & { logo: Awaited<ReturnType<typeof getTeamInfo>>["brand"]["logo"] };

/** Hero 16 adaptado: foto amplia (LCP, única con priority) y panel claro con el texto. */
function Hero({ logo, titleLines, intro, photo, videoSrc }: HeroProps) {
  let word = 0;
  return (
    <section aria-labelledby="inicio-titulo" className="mx-auto w-full max-w-[1200px] px-5 pt-5 md:px-8 md:pt-8">
      <div className="relative overflow-hidden rounded-3xl bg-(--color-surface)">
        {/* Móvil: foto arriba con proporción fija; escritorio: foto de fondo y panel encima. */}
        <div className="relative aspect-[4/3] md:absolute md:inset-0 md:aspect-auto">
          <Photo image={photo} priority sizes="(min-width: 1200px) 1136px, (min-width: 768px) calc(100vw - 64px), calc(100vw - 40px)" label="Foto del club" />
          {videoSrc && <HeroVideo src={videoSrc} />}
        </div>
        {/* Altura mínima moderada (no 100vh): deja ver la siguiente sección; el texto nunca se recorta. */}
        <div className="relative md:flex md:min-h-[min(600px,calc(100svh-11rem))] md:items-end md:p-8 lg:p-10">
          {/* Escritorio: panel oscuro casi transparente y texto blanco; la foto se ve sin perder contraste. */}
          <div className="bg-(--color-surface) p-6 md:max-w-[560px] md:rounded-2xl md:border md:border-white/15 md:bg-black/35 md:p-8 md:shadow-lg md:backdrop-blur-[3px] lg:p-10">
            {/* El logo ya incluye el nombre ("Proyecto Engaro"); su alt lo da a lectores de pantalla. */}
            <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} sizes="96px" className="h-20 w-auto md:h-24 md:rounded-xl md:bg-white/90 md:p-2" />
            <h1 id="inicio-titulo" className="mt-5 text-[40px] leading-[1.05] font-semibold tracking-tight text-(--color-text) [font-family:inherit] md:text-5xl md:text-white lg:text-6xl">
              {/* Un solo nombre accesible; las palabras animadas quedan ocultas a lectores de pantalla. */}
              <span className="sr-only">{titleLines.join(" ")}</span>
              <span aria-hidden>
                {titleLines.map((line) => (
                  <span key={line} className="block">
                    {line.split(" ").map((w, i) => (
                      <span key={i}>
                        {i > 0 && " "}
                        <span className="stagger-word" style={{ animationDelay: `${word++ * 70}ms` }}>
                          {w}
                        </span>
                      </span>
                    ))}
                  </span>
                ))}
              </span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-(--color-text-muted) md:text-white/90">{intro}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href={joinCta.href} className={cn(buttonVariants({ size: "lg" }), "rounded-full px-6")}>
                Únete al equipo
              </Link>
              <Link
                href="/equipo/"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full border-(--color-control-border) bg-(--color-surface) px-6 text-(--color-text)")}
              >
                Conoce al equipo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
