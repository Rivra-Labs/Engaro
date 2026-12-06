import { Skeleton } from "@/components/ui/skeleton";

export default function CalendarioLoading() {
  return (
    <div aria-busy="true" className="mx-auto w-full max-w-[1200px] px-5 pt-8 pb-12 md:px-8 lg:pt-12 lg:pb-16">
      <p role="status" className="sr-only">Cargando calendario…</p>
      <div className="mb-6 border-b border-(--color-border) pb-6 md:mb-8 md:pb-8">
        <Skeleton className="mb-3 h-4 w-48" />
        <Skeleton className="h-12 w-full max-w-lg" />
        <Skeleton className="mt-4 h-12 w-full max-w-[600px]" />
      </div>
      <div className="rounded-3xl border border-(--color-border) bg-(--color-surface) p-4 sm:p-6 lg:p-8">
        <Skeleton className="h-7 w-36 rounded-full" />
        <Skeleton className="mt-4 h-9 w-full max-w-lg" />
        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div><Skeleton className="h-56 w-full rounded-2xl" /><Skeleton className="mt-4 h-12 w-full rounded-full" /></div>
          <Skeleton className="mx-auto aspect-[4/5] w-full max-w-[380px] rounded-2xl lg:max-w-none" />
        </div>
      </div>
    </div>
  );
}
