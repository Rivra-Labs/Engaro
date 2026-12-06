import { Skeleton } from "@/components/ui/skeleton";

export default function PatrocinadoresLoading() {
  return (
    <div aria-busy="true" className="mx-auto w-full max-w-[1200px] px-5 pt-8 pb-12 md:px-8 lg:pt-12 lg:pb-16">
      <p role="status" className="sr-only">Cargando patrocinadores…</p>
      <div className="border-b border-(--color-border) pb-6 md:pb-8">
        <Skeleton className="mb-3 h-4 w-48" />
        <Skeleton className="h-16 w-full max-w-[800px]" />
        <Skeleton className="mt-4 h-12 w-full max-w-[600px]" />
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 md:mt-8 md:grid-cols-3 md:gap-5">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="rounded-2xl border border-(--color-border) bg-(--color-surface) p-3 sm:p-5">
            <Skeleton className="h-20 w-full rounded-xl sm:h-28" />
            <Skeleton className="mt-3 h-6 w-full" />
            <Skeleton className="mt-2 h-20 w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
