import type { ReactNode } from "react";

/** Bloque centrado compartido por la 404 y el error: ocupa el alto libre del <main> (flex-1), sin sumar 100vh. */
export function StateMessage({ eyebrow, title, description, actions, role }: { eyebrow?: ReactNode; title: string; description: string; actions: ReactNode; role?: "alert" }) {
  return (
    <div className="flex flex-1 items-center justify-center bg-(--color-background) px-6 py-16 [font-family:ui-sans-serif,system-ui,sans-serif] md:py-20">
      <div role={role} className="w-full max-w-[560px] text-center">
        {eyebrow}
        <h1 className="text-[28px] leading-tight font-medium tracking-[-0.02em] text-(--color-text) [font-family:inherit] md:text-4xl">{title}</h1>
        <p className="mt-3 text-base leading-relaxed text-(--color-text-muted)">{description}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">{actions}</div>
      </div>
    </div>
  );
}

export const primaryAction =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-(--color-primary) px-6 text-sm font-medium text-(--color-on-primary) transition-colors duration-150 hover:bg-(--color-primary-hover) active:bg-(--color-primary-active) motion-reduce:transition-none";
export const linkAction = "inline-flex min-h-11 items-center text-sm font-medium text-(--color-link) underline underline-offset-[0.2em] hover:text-(--color-link-hover)";
