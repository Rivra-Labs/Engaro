import { Skeleton } from "@/components/ui/skeleton";

export default function AtletasLoading() {
  return (
    <div aria-busy="true" className="mx-auto w-full max-w-[1200px] px-5 pt-8 pb-12 md:px-8 lg:pt-12 lg:pb-16">
      <p role="status" className="sr-only">Cargando atletas…</p>
      <div className="border-b border-(--color-border) pb-7 lg:pb-9">
        <Skeleton className="mb-3 h-4 w-40" />
        <Skeleton className="h-16 w-full max-w-[650px]" />
        <Skeleton className="mt-4 h-12 w-full max-w-[600px]" />
      </div>
      <div className="mt-3 flex min-h-11 items-center justify-between md:mt-5">
        <Skeleton className="h-5 w-20 md:w-48" />
        <Skeleton className="h-5 w-20 md:hidden" />
      </div>
      <div className="mt-3 hidden rounded-2xl border border-(--color-border) bg-(--color-surface) p-4 sm:p-6 md:block">
        <Skeleton className="h-6 w-44" />
        {[0, 1].map((group) => (
          <div key={group} className="mt-5 flex flex-wrap gap-2">
            {Array.from({ length: group === 0 ? 6 : 5 }, (_, i) => <Skeleton key={i} className="h-11 w-24 rounded-full" />)}
          </div>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4 md:grid-cols-3 md:gap-5 lg:grid-cols-4 lg:gap-y-8">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="rounded-2xl border border-(--color-border)">
            <Skeleton className="aspect-[4/5] rounded-t-2xl rounded-b-none" />
            <div className="p-3 sm:p-4">
              <Skeleton className="h-6 w-3/4 sm:h-7" />
              <Skeleton className="mt-1 h-5 w-1/2" />
              <Skeleton className="mt-3 h-8 w-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
