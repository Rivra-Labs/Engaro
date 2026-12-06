"use client";

import Link from "next/link";
import { useTransition } from "react";
import { CircleAlertIcon } from "lucide-react";
import { linkAction, primaryAction, StateMessage } from "@/components/states/state-message";

// Envuelve todas las páginas bajo el layout raíz: navegación y footer siguen disponibles si falla una sección.
// Nunca muestra error.message (en producción es genérico y en desarrollo puede filtrar detalles internos).
export default function Error({ retry }: { error: unknown; retry: () => void }) {
  // retry() (Next 16) vuelve a pedir y renderizar el segmento; si falla otra vez, se queda este mensaje.
  const [pending, startTransition] = useTransition();
  return (
    <StateMessage
      role="alert"
      eyebrow={<CircleAlertIcon aria-hidden className="mx-auto mb-4 size-8 text-(--color-error)" />}
      title="No pudimos cargar esta sección."
      description="Ocurrió un problema. Puedes intentarlo de nuevo."
      actions={
        <>
          <button type="button" onClick={() => startTransition(retry)} disabled={pending} className={`${primaryAction} disabled:cursor-wait disabled:bg-(--color-primary-active)`}>
            {pending ? "Reintentando…" : "Reintentar"}
          </button>
          <Link href="/" className={linkAction}>
            Volver al inicio
          </Link>
        </>
      }
    />
  );
}
