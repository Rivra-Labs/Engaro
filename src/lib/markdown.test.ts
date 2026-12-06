import { test } from "node:test";
import assert from "node:assert/strict";
import { parseInline, parseMarkdown } from "./markdown.ts";

test("bloques: subtítulo, párrafo, listas e imagen", () => {
  const b = parseMarkdown("## Salida\n\nUna línea\ncontinúa.\n\n- uno\n- dos\n\n1. a\n2. b\n\n![Meta](/img/meta.webp)");
  assert.deepEqual(b.map((x) => x.type), ["h2", "p", "ul", "ol", "img"]);
  assert.deepEqual(b[1], { type: "p", content: [{ type: "text", text: "Una línea continúa." }] });
});

test("enlaces y negritas en línea", () => {
  assert.deepEqual(parseInline("Ver **resultados** en [la web](https://ejemplo.com)."), [
    { type: "text", text: "Ver " },
    { type: "strong", text: "resultados" },
    { type: "text", text: " en " },
    { type: "link", text: "la web", href: "https://ejemplo.com" },
    { type: "text", text: "." },
  ]);
});

test("enlaces inseguros quedan como texto", () => {
  assert.deepEqual(parseInline("[clic](javascript:alert(1))")[0].type, "text");
  assert.deepEqual(parseInline("[x](//otro.com)"), [{ type: "text", text: "x" }]);
});
