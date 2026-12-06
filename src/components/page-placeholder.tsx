// Provisional: cada ruta lo usa hasta que se construya su vista según el plan.
export function PagePlaceholder({ title, planRef }: { title: string; planRef: string }) {
  return (
    // Alto extra a propósito para poder probar la barra condensada al hacer scroll.
    <div className="mx-auto flex min-h-[160vh] w-full max-w-5xl flex-col gap-4 px-4 py-10 sm:px-6 sm:py-16">
      <h1 className="text-5xl text-balance break-words text-petroleum sm:text-6xl">{title}</h1>
      <p className="text-lg text-muted-foreground">En construcción · {planRef} del plan.</p>
    </div>
  );
}
