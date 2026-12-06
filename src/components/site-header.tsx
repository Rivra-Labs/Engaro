"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { MenuIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export type NavItem = { label: string; href: string };

type SiteHeaderProps = {
  brand: ReactNode;
  items: NavItem[];
  cta: NavItem;
  /** Píxeles de scroll a partir de los cuales la barra se condensa en píldora. */
  threshold?: number;
};

const isHash = (href: string) => href.startsWith("#");
const stripSlash = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);

/** Barra completa arriba; al bajar se condensa en píldora flotante con indicador del enlace activo. */
export function SiteHeader({ brand, items, cta, threshold = 24 }: SiteHeaderProps) {
  const pathname = stripSlash(usePathname());
  const condensed = useScrolledPast(threshold);
  const activeHash = useScrollSpy(items.filter((i) => isHash(i.href)).map((i) => i.href), pathname);
  const [menuOpen, setMenuOpen] = useState(false);

  const active = items.find((i) =>
    isHash(i.href) ? i.href === activeHash : pathname === i.href || pathname.startsWith(`${i.href}/`),
  );
  const ariaCurrent = (i: NavItem) => (i === active ? (isHash(i.href) ? "location" : "page") : undefined);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 px-3">
        <div
          className={cn(
            // max-width y padding se animan juntos para que la barra "se encoja" hacia el centro
            "mx-auto flex items-center justify-between gap-4 border transition-[max-width,margin,padding,border-radius,background-color,box-shadow] duration-300 ease-out motion-reduce:transition-none",
            condensed
              ? "mt-3 h-16 max-w-5xl rounded-full border-border bg-card/95 px-3 pl-6 shadow-lg backdrop-blur"
              : "mt-0 h-20 max-w-7xl rounded-none border-transparent bg-background px-3",
          )}
        >
          <Link href="/" className="font-heading text-3xl tracking-wider text-petroleum">
            {brand}
          </Link>

          <nav aria-label="Principal" className="hidden lg:block">
            <IndicatorList items={items} active={active} ariaCurrent={ariaCurrent} />
          </nav>

          <div className="flex items-center gap-2">
            <Link href={cta.href} className={cn(buttonVariants(), "rounded-full px-5")} aria-current={pathname === cta.href ? "page" : undefined}>
              {cta.label}
            </Link>
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger
                className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "lg:hidden")}
                aria-label="Abrir menú"
              >
                <MenuIcon className="size-6" />
              </SheetTrigger>
              <SheetContent side="right" className="pt-14">
                <SheetTitle className="sr-only">Menú</SheetTitle>
                <nav aria-label="Principal">
                  <ul className="flex flex-col px-2">
                    {items.map((i) => (
                      <li key={i.href}>
                        <Link
                          href={i.href}
                          aria-current={ariaCurrent(i)}
                          onClick={() => setMenuOpen(false)}
                          className="flex min-h-11 items-center rounded-lg px-4 text-base text-muted-foreground hover:bg-muted hover:text-foreground aria-[current]:font-semibold aria-[current]:text-foreground aria-[current]:underline aria-[current]:decoration-primary aria-[current]:decoration-2 aria-[current]:underline-offset-8"
                        >
                          {i.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      {/* Reserva la altura de la barra fija para que el contenido no quede debajo. */}
      <div aria-hidden className="h-20 shrink-0" />
    </>
  );
}

function IndicatorList({
  items,
  active,
  ariaCurrent,
}: {
  items: NavItem[];
  active?: NavItem;
  ariaCurrent: (i: NavItem) => "page" | "location" | undefined;
}) {
  const listRef = useRef<HTMLUListElement>(null);
  const [bar, setBar] = useState<{ x: number; w: number } | null>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const el = active && list.querySelector<HTMLElement>(`[data-href="${CSS.escape(active.href)}"]`);
      setBar(el ? { x: el.offsetLeft, w: el.offsetWidth } : null);
    };
    measure();
    // Re-mide cuando cambia el ancho (carga de fuentes, resize).
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, [active]);

  return (
    <ul ref={listRef} className="relative flex items-center gap-1">
      {items.map((i) => (
        <li key={i.href}>
          <Link
            href={i.href}
            data-href={i.href}
            aria-current={ariaCurrent(i)}
            className="flex h-11 items-center rounded-full px-3 text-[0.95rem] text-muted-foreground transition-colors duration-200 hover:text-foreground motion-reduce:transition-none aria-[current]:font-semibold aria-[current]:text-foreground"
          >
            {i.label}
          </Link>
        </li>
      ))}
      {/* Barra de 1px escalada: se anima con transform en vez de left/width. */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute bottom-0.5 left-0 h-0.5 w-px origin-left rounded-full bg-primary transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none",
          bar ? "opacity-100" : "opacity-0",
        )}
        style={bar ? { transform: `translateX(${bar.x + 12}px) scaleX(${bar.w - 24})` } : undefined}
      />
    </ul>
  );
}

function useScrolledPast(threshold: number) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setPast(window.scrollY > threshold));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, [threshold]);
  return past;
}

/** Devuelve el `#id` de la sección que ocupa la franja central de la pantalla. */
function useScrollSpy(hashes: string[], pathname: string) {
  const [current, setCurrent] = useState<string>();
  const key = hashes.join("|");
  useEffect(() => {
    const sections = key
      .split("|")
      .filter(Boolean)
      .map((h) => document.getElementById(h.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setCurrent(`#${hit.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [key, pathname]);
  return current;
}
