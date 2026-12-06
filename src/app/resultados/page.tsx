import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/page-placeholder";

export const metadata: Metadata = { title: "Resultados" };

export default function ResultadosPage() {
  return <PagePlaceholder title="Resultados" planRef="3.4" />;
}
