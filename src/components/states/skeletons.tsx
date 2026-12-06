import type { ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";

// Esqueletos de carga por tipo de vista. Mismo contenedor que las páginas reales para que no salte el layout.
// Un solo anuncio accesible por pantalla; las formas son decorativas (aria-hidden en Skeleton).

const page = "mx-auto w-full max-w-[1400px] px-4 py-24 md:px-6 lg:px-8 lg:py-32";

function Loading({ className = page, children }: { className?: string; children: ReactNode }) {
  return (
    <div aria-busy="true" className={className}>
      <p role="status" aria-live="polite" className="sr-only">
        Cargando contenido…
      </p>
      {children}
    </div>
  );
}

function Header() {
  return (
    <>
      <Skeleton className="h-10 w-full max-w-[520px] lg:h-12" />
      <Skeleton className="mt-5 h-5 w-full max-w-[640px]" />
      <Skeleton className="mt-2 h-5 w-2/3 max-w-[420px]" />
    </>
  );
}

/** Fallback general: cabecera y tres bloques. */
export function PageSkeleton() {
  return (
    <Loading>
      <Header />
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-16">
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-40 rounded-2xl" />
        ))}
      </div>
    </Loading>
  );
}

/** Listado editorial (noticias): destacada 16/10 y filas. */
export function ListSkeleton() {
  return (
    <Loading>
      <Header />
      <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-12">
        <Skeleton className="aspect-[16/10] rounded-2xl lg:col-span-7" />
        <div className="lg:col-span-4 lg:col-start-9">
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="mt-4 h-8 w-full" />
          <Skeleton className="mt-2 h-8 w-3/4" />
          <Skeleton className="mt-5 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-5/6" />
        </div>
      </div>
      <div className="mt-12 flex flex-col gap-2 lg:mt-16">
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-24 rounded-2xl" />
        ))}
      </div>
    </Loading>
  );
}

/** Directorio en cuadrícula (atletas): tarjetas 4/5 con nombre. */
export function GridSkeleton() {
  return (
    <Loading>
      <Header />
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-12">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i}>
            <Skeleton className="aspect-[4/5] rounded-2xl" />
            <Skeleton className="mt-3 h-5 w-3/4" />
            <Skeleton className="mt-2 h-4 w-1/2" />
          </div>
        ))}
      </div>
    </Loading>
  );
}

/** Galería: mosaico con proporciones fijas (no aleatorias). */
export function GallerySkeleton() {
  const ratios = ["aspect-[3/2]", "aspect-[2/3]", "aspect-[4/3]", "aspect-square", "aspect-[3/2]", "aspect-[4/5]"];
  return (
    <Loading>
      <Header />
      <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {ratios.map((r, i) => (
          <Skeleton key={i} className={`mb-4 rounded-2xl ${r}`} />
        ))}
      </div>
    </Loading>
  );
}

/** Ficha de detalle (noticia, evento, perfil): título, imagen 16/10 y párrafos en columna de lectura. */
export function DetailSkeleton() {
  return (
    <Loading className="mx-auto w-full max-w-[720px] px-4 py-24 md:px-6 lg:py-32">
      <Skeleton className="h-4 w-40" />
      <Skeleton className="mt-5 h-10 w-full" />
      <Skeleton className="mt-2 h-10 w-2/3" />
      <Skeleton className="mt-10 aspect-[16/10] w-full rounded-2xl" />
      <div className="mt-10 flex flex-col gap-3">
        {["w-full", "w-full", "w-11/12", "w-full", "w-4/5"].map((w, i) => (
          <Skeleton key={i} className={`h-4 ${w}`} />
        ))}
      </div>
    </Loading>
  );
}
