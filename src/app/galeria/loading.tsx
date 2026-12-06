import { Skeleton } from "@/components/ui/skeleton";

export default function GaleriaLoading() {
  return (
    <div aria-busy="true" className="mx-auto w-full max-w-[1200px] px-5 pt-8 pb-12 md:px-8 lg:pt-12 lg:pb-16">
      <p role="status" className="sr-only">Cargando galería…</p>
      <div className="border-b border-(--color-border) pb-6 md:pb-8">
        <Skeleton className="mb-3 h-4 w-48" />
        <Skeleton className="h-16 w-full max-w-[800px]" />
        <Skeleton className="mt-4 h-12 w-full max-w-[600px]" />
      </div>
      <div className="mt-3 flex min-h-11 items-center justify-between md:mt-5"><Skeleton className="h-5 w-24" /><Skeleton className="h-5 w-20 md:hidden" /></div>
      <Skeleton className="mt-3 hidden h-24 w-full rounded-2xl md:block" />
      <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => <div key={i}><Skeleton className="aspect-square rounded-xl" /><Skeleton className="mt-2 h-4 w-3/4" /></div>)}
      </div>
    </div>
  );
}
