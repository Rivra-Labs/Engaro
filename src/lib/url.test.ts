import { test } from "node:test";
import assert from "node:assert/strict";
import { externalUrl } from "./url.ts";

test("acepta URL absolutas http(s)", () => {
  assert.equal(externalUrl("  https://example.com/inscripcion "), "https://example.com/inscripcion");
  assert.equal(externalUrl("http://example.com"), "http://example.com/");
});

test("rechaza vacías, mal formadas, relativas y protocolos no permitidos", () => {
  for (const v of [undefined, null, "", "   ", "no es url", "/unete", "#inscripcion", "example.com", "javascript:alert(1)", "data:text/html,hola", "mailto:a@b.com", "tel:5551234", "ftp://example.com", "https://user:pass@example.com", "https://user@example.com", "http://"])
    assert.equal(externalUrl(v), undefined, String(v));
});
