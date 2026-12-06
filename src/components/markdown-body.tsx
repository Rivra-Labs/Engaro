import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { parseMarkdown, type Inline } from "@/lib/markdown";
import { asset } from "@/lib/asset";

function inline(parts: Inline[]): ReactNode[] {
  return parts.map((p, i) => {
    if (p.type === "strong") return <strong key={i} className="font-semibold text-(--color-text)">{p.text}</strong>;
    if (p.type === "link") {
      const cls = "text-(--color-link) underline underline-offset-[0.2em] hover:text-(--color-link-hover)";
      // Rutas internas con el router (respeta basePath); externas en pestaña nueva.
      return p.href.startsWith("/") ? (
        <Link key={i} href={p.href} className={cls}>{p.text}</Link>
      ) : (
        <a key={i} href={p.href} target="_blank" rel="noopener noreferrer" className={cls}>{p.text}</a>
      );
    }
    return p.text;
  });
}

const VARIANT = {
  article: "gap-5 text-base leading-[1.75] text-(--color-text) md:text-lg",
  compact: "gap-4 text-base leading-relaxed text-(--color-text-muted)",
};

/** Texto escrito en markdown simple: cuerpo de noticia (article) o descripción breve (compact). */
export function MarkdownBody({ source, variant = "article" }: { source: string; variant?: keyof typeof VARIANT }) {
  return (
    <div className={`flex flex-col ${VARIANT[variant]}`}>
      {parseMarkdown(source).map((b, i) => {
        switch (b.type) {
          case "h2":
            return <h2 key={i} className="mt-6 [font-family:inherit] text-2xl leading-tight font-medium tracking-[-0.015em]">{inline(b.content)}</h2>;
          case "h3":
            return <h3 key={i} className="mt-4 [font-family:inherit] text-xl leading-snug font-medium tracking-normal">{inline(b.content)}</h3>;
          case "ul":
          case "ol": {
            const L = b.type;
            return (
              <L key={i} className={`flex flex-col gap-2 pl-6 ${L === "ul" ? "list-disc" : "list-decimal"} marker:text-(--color-text-muted)`}>
                {b.items.map((it, j) => <li key={j}>{inline(it)}</li>)}
              </L>
            );
          }
          case "img":
            return (
              // shortcut: sin dimensiones en el markdown, la imagen se muestra a 16:9 recortada; añadir tamaño si hace falta otra proporción.
              <span key={i} className="relative my-2 block aspect-video overflow-hidden rounded-2xl bg-(--color-highlight)">
                <Image src={b.src.startsWith("/") ? asset(b.src) : b.src} alt={b.alt} fill sizes="720px" className="object-cover" />
              </span>
            );
          default:
            return <p key={i}>{inline(b.content)}</p>;
        }
      })}
    </div>
  );
}
