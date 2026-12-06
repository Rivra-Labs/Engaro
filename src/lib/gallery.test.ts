import { test } from "node:test";
import assert from "node:assert/strict";
import { ALL, countLabel, filterGallery, galleryOptions, isYouTubeId, rowSpan, type GalleryItem } from "./gallery.ts";

const img = (id: string, season: number, eventSlug?: string): GalleryItem => ({
  id, type: "image", alt: id, season, eventSlug, eventName: eventSlug && `Evento ${eventSlug}`, dateLabel: "", src: "", width: 1, height: 1,
});
const items = [img("a", 2026, "10k"), img("b", 2026), img("c", 2025, "10k"), img("d", 2025, "trail")];
const ids = (l: GalleryItem[]) => l.map((m) => m.id);

test("filtros AND y Todos", () => {
  assert.deepEqual(ids(filterGallery(items, { event: ALL, season: ALL })), ["a", "b", "c", "d"]);
  assert.deepEqual(ids(filterGallery(items, { event: "10k", season: ALL })), ["a", "c"]);
  assert.deepEqual(ids(filterGallery(items, { event: "10k", season: "2025" })), ["c"]);
  assert.deepEqual(filterGallery(items, { event: "trail", season: "2026" }), []);
});

test("opciones desde los datos", () => {
  const o = galleryOptions(items);
  assert.deepEqual(o.events.map((e) => e.id), ["10k", "trail"]);
  assert.deepEqual(o.seasons.map((s) => s.label), ["Temporada 2026", "Temporada 2025"]);
});

test("contador en singular y plural", () => {
  assert.equal(countLabel(0), "0 elementos");
  assert.equal(countLabel(1), "1 elemento");
  assert.equal(countLabel(24), "24 elementos");
});

test("solo ids de YouTube válidos", () => {
  assert.ok(isYouTubeId("ejemplo0001"));
  for (const v of ["", "corto", "demasiadolargo1", "<script>xx", "abc def ghi", "https://youtu.be/x"]) assert.equal(isYouTubeId(v), false, v);
});

test("las verticales ocupan más filas que las horizontales", () => {
  assert.ok(rowSpan(800, 1200) > rowSpan(1200, 800));
});
