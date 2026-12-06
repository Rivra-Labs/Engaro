import Link from "next/link";
import { linkAction, primaryAction, StateMessage } from "@/components/states/state-message";

// Sitio estático: GitHub Pages sirve esta página (404.html) para cualquier URL que no exista, incluida una
// noticia, evento o atleta sin publicar (las fichas llaman a notFound()). No redirige: el visitante decide.
export default function NotFound() {
  return (
    <StateMessage
      eyebrow={<p className="mb-4 text-7xl leading-none font-semibold tracking-tight text-(--color-primary) md:text-8xl">404</p>}
      title="Esta ruta no lleva a ninguna parte."
      description="La página que buscas no existe o ya no está disponible."
      actions={
        <>
          <Link href="/" className={primaryAction}>
            Volver al inicio
          </Link>
          <Link href="/calendario/" className={linkAction}>
            Ver calendario
          </Link>
        </>
      }
    />
  );
}
