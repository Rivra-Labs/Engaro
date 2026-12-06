import type { Metadata } from "next";
import { SponsorsPage } from "@/components/sponsors-page";
import { getSponsorGroups } from "@/lib/data";

export const metadata: Metadata = {
  title: "Patrocinadores",
  description: "Conoce a las marcas y organizaciones que apoyan al club y comparten nuestra pasión por correr.",
};

export default async function PatrocinadoresPage() {
  return (
    <SponsorsPage
      title="Nuestros patrocinadores"
      description="Gracias a las marcas y organizaciones que apoyan al club."
      groups={await getSponsorGroups()}
      cta={{
        title: "¿Quieres apoyar al club?",
        description: "Conversemos sobre cómo colaborar con Engaro.",
        label: "Quiero patrocinar",
        // Único formulario de contacto del sitio (sección de /equipo). No tiene campo de motivo que preseleccionar.
        href: "/equipo/#contacto",
      }}
    />
  );
}
