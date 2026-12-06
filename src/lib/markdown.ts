// Markdown mínimo para el cuerpo de noticias: subtítulos, párrafos, listas, imágenes, enlaces y negritas.
// Produce datos, no HTML: el componente los pinta como elementos de React (sin innerHTML).
export type Inline = { type: "text" | "strong"; text: string } | { type: "link"; text: string; href: string };
export type Block =
  | { type: "h2" | "h3" | "p"; content: Inline[] }
  | { type: "ul" | "ol"; items: Inline[][] }
  | { type: "img"; alt: string; src: string };

/** Solo enlaces seguros: http(s), mailto o rutas del propio sitio. Lo demás queda como texto. */
export const safeHref = (href: string) => (/^(https?:\/\/|mailto:|\/(?!\/))/i.test(href) ? href : undefined);

export function parseInline(text: string): Inline[] {
  const out: Inline[] = [];
  const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    if (m.index > last) out.push({ type: "text", text: text.slice(last, m.index) });
    if (m[1]) out.push({ type: "strong", text: m[1] });
    else {
      const href = safeHref(m[3]);
      out.push(href ? { type: "link", text: m[2], href } : { type: "text", text: m[2] });
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ type: "text", text: text.slice(last) });
  return out;
}

export function parseMarkdown(md: string): Block[] {
  const blocks: Block[] = [];
  for (const chunk of md.replace(/\r\n/g, "\n").split(/\n{2,}/)) {
    const lines = chunk.split("\n").map((l) => l.trim()).filter(Boolean);
    if (!lines.length) continue;
    const first = lines[0];
    const img = /^!\[([^\]]*)\]\(([^)\s]+)\)$/.exec(first);
    if (first.startsWith("### ")) blocks.push({ type: "h3", content: parseInline(first.slice(4)) });
    else if (first.startsWith("## ")) blocks.push({ type: "h2", content: parseInline(first.slice(3)) });
    else if (img && safeHref(img[2])) blocks.push({ type: "img", alt: img[1], src: img[2] });
    else if (lines.every((l) => /^[-*] /.test(l))) blocks.push({ type: "ul", items: lines.map((l) => parseInline(l.slice(2))) });
    else if (lines.every((l) => /^\d+\. /.test(l))) blocks.push({ type: "ol", items: lines.map((l) => parseInline(l.replace(/^\d+\. /, ""))) });
    else blocks.push({ type: "p", content: parseInline(lines.join(" ")) });
  }
  return blocks;
}
