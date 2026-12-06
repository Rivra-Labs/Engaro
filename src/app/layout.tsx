import type { Metadata } from "next";
import Image from "next/image";
import { Bebas_Neue, Source_Sans_3 } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getTeamInfo } from "@/lib/data";
import { joinCta, navItems } from "@/lib/site";
import "./globals.css";

const sans = Source_Sans_3({ variable: "--font-sans", subsets: ["latin"] });
// Display: solo titulares, nunca párrafos.
const display = Bebas_Neue({ variable: "--font-display", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Engaro · Equipo de running de Calkiní", template: "%s · Engaro" },
  description: "Equipo de running de Calkiní, Campeche: atletas, resultados, calendario y cómo unirte.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { brand, contact } = await getTeamInfo();
  const contactLinks = [
    ...(contact.email ? [{ label: contact.email, href: `mailto:${contact.email}` }] : []),
    ...contact.socials.map((s) => ({ label: s.label, href: s.url })),
  ];

  return (
    <html lang="es-MX" className={`${sans.variable} ${display.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-card focus:px-4 focus:py-3 focus:shadow-lg"
        >
          Saltar al contenido
        </a>
        <SiteHeader
          brand={
            <span className="flex items-center gap-2">
              {/* Decorativo: el nombre en texto ya da el nombre accesible del enlace. Sin priority ni eager: la única precarga es la foto del hero (LCP). */}
              <Image src={brand.emblem.src} alt="" width={brand.emblem.width} height={brand.emblem.height} sizes="56px" className="h-10 w-auto" />
              Engaro
            </span>
          }
          items={navItems}
          cta={joinCta}
        />
        <main id="contenido" tabIndex={-1} className="flex flex-1 flex-col outline-none">
          {children}
        </main>
        <SiteFooter
          brand="Engaro"
          links={[...navItems, joinCta]}
          contact={contactLinks}
          legal={`© ${new Date().getFullYear()} Engaro · ${contact.address}`}
        />
      </body>
    </html>
  );
}
