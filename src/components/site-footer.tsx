"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type FooterLink = { label: string; href: string };

type SiteFooterProps = {
  brand: ReactNode;
  links: FooterLink[];
  /** Enlaces externos o de contacto (redes, correo). */
  contact: FooterLink[];
  legal: ReactNode;
};

/** Footer de una fila con un subrayado que se desliza al enlace con hover o foco. */
export function SiteFooter({ brand, links, contact, legal }: SiteFooterProps) {
  return (
    // surface-dark: el foco pasa a blanco sobre el petróleo
    <footer className="surface-dark bg-petroleum text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:py-6">
        <Link href="/" className="font-heading text-3xl tracking-wider">
          {brand}
        </Link>
        <GlideList items={links} label="Secciones del sitio" />
        <GlideList items={contact} label="Contacto y redes" external />
        <p className="text-sm text-primary-foreground/80">{legal}</p>
      </div>
    </footer>
  );
}

function GlideList({ items, label, external }: { items: FooterLink[]; label: string; external?: boolean }) {
  const listRef = useRef<HTMLUListElement>(null);
  const [bar, setBar] = useState<{ x: number; y: number; w: number; visible: boolean }>({ x: 0, y: 0, w: 0, visible: false });

  // Mide respecto a la lista; con enlaces en varias líneas (móvil) también sigue la altura.
  const glideTo = (el: HTMLElement) =>
    setBar({ x: el.offsetLeft + 8, y: el.offsetTop + el.offsetHeight - 10, w: el.offsetWidth - 16, visible: true });
  // Se oculta sin moverse, para que el próximo enlace la reciba deslizándose desde aquí.
  const hide = () => setBar((b) => ({ ...b, visible: false }));

  if (!items.length) return null;

  return (
    <nav aria-label={label}>
      <ul
        ref={listRef}
        className="relative -mx-2 flex flex-wrap items-center"
        onPointerLeave={hide}
        onBlur={(e) => !listRef.current?.contains(e.relatedTarget) && hide()}
      >
        {items.map((i) => {
          const isExternal = external && /^https?:/.test(i.href);
          const props = {
            className: "flex h-11 items-center px-2 text-[0.95rem] text-primary-foreground/80 transition-colors duration-200 hover:text-primary-foreground focus-visible:text-primary-foreground motion-reduce:transition-none",
            onPointerEnter: (e: React.PointerEvent<HTMLElement>) => glideTo(e.currentTarget),
            onFocus: (e: React.FocusEvent<HTMLElement>) => glideTo(e.currentTarget),
          };
          return (
            <li key={i.href}>
              {external ? (
                <a href={i.href} {...props} {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}>
                  {i.label}
                  {isExternal && <span className="sr-only"> (se abre en una pestaña nueva)</span>}
                </a>
              ) : (
                <Link href={i.href} {...props}>
                  {i.label}
                </Link>
              )}
            </li>
          );
        })}
        {/* Barra de 1px escalada: se anima con transform en vez de left/width. */}
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute top-0 left-0 h-0.5 w-px origin-left rounded-full bg-turquoise-bright transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none",
            bar.visible ? "opacity-100" : "opacity-0",
          )}
          style={{ transform: `translate(${bar.x}px, ${bar.y}px) scaleX(${bar.w})` }}
        />
      </ul>
    </nav>
  );
}
