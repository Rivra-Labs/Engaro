import { test } from "node:test";
import assert from "node:assert/strict";
import { getAthlete, getAthletes, getEvent, getFeaturedAthletes, getResultHighlights, getEvents, getMedia, getNews, getNewsPost, getResults, getSponsorGroups } from "./index.ts";

test("solo contenido publicado (RN-01)", async () => {
  assert.ok((await getAthletes()).every((a) => a.status === "published"));
  assert.equal(await getAthlete("borrador-ejemplo"), undefined);
  assert.equal(await getAthlete("retirado-ejemplo"), undefined);
  assert.equal(await getNewsPost("noticia-borrador"), undefined);
});

test("noticias más recientes primero (RF-05)", async () => {
  const dates = (await getNews()).map((n) => n.publishedAt);
  assert.deepEqual(dates, [...dates].sort().reverse());
});

test("noticias programadas no se ven antes de su fecha", async () => {
  assert.equal(await getNewsPost("noticia-programada", new Date("2026-12-05T12:00:00-06:00")), undefined);
  assert.ok(await getNewsPost("noticia-programada", new Date("2027-06-02T00:00:00-06:00")));
  assert.ok((await getNews(new Date("2026-12-05"))).every((n) => n.slug !== "noticia-programada"));
});

test("resultados: filtros combinados y sin atletas retirados (RF-04, RN-02)", async () => {
  const all = await getResults();
  assert.ok(all.every((r) => r.athleteSlug !== "retirado-ejemplo" && r.status === "published"));
  const tenK2026 = await getResults({ distanceKm: 10, season: 2026 });
  assert.deepEqual(tenK2026.map((r) => r.id), ["r3"]);
  assert.deepEqual(await getResults({ athlete: "luis-ejemplo", distanceKm: 10 }), []);
});

test("eventos: próximos/pasados y participantes publicados (RF-06)", async () => {
  const { upcoming, past } = await getEvents(new Date("2026-12-05T12:00:00-06:00"));
  assert.deepEqual(upcoming.map((e) => e.slug), ["carrera-del-pavito-2026", "carrera-navidena-2026", "entrenamiento-largo", "medio-maraton-cancun-2027"]);
  assert.deepEqual(past.map((e) => e.slug), ["10k-noviembre-2026"]);
  const ev = await getEvent("carrera-navidena-2026");
  // Sin retirados, borradores ni slugs inexistentes, en el orden de los datos.
  assert.deepEqual(ev?.participants.map((a) => a.slug), ["ana-ejemplo", "luis-ejemplo", "sofia-ejemplo", "diego-ejemplo", "paula-ejemplo"]);
  assert.equal(await getEvent("evento-borrador"), undefined);
});

test("galería: solo publicada, reciente primero y sin eventos no publicados", async () => {
  const media = await getMedia();
  assert.ok(media.every((m) => m.status === "published"));
  assert.deepEqual(media.map((m) => m.date), [...media.map((m) => m.date)].sort().reverse());
  assert.equal(media.find((m) => m.id === "m12")?.event, undefined);
  assert.equal(media.find((m) => m.id === "m01")?.event?.slug, "10k-noviembre-2026");
});

test("patrocinadores por nivel: orden explícito, sin vacíos, borradores ni niveles inexistentes (RF-08)", async () => {
  const groups = await getSponsorGroups();
  assert.deepEqual(groups.map((g) => g.level.id), ["principal", "oficiales", "colaboradores"]);
  assert.deepEqual(groups[1].sponsors.map((s) => s.id), ["hidrata", "clinica-paso"]);
  const all = groups.flatMap((g) => g.sponsors);
  assert.ok(all.every((s) => s.status === "published"));
  assert.ok(!all.some((s) => s.id === "s9"));
});

test("portada: atletas destacados solo publicados", async () => {
  assert.deepEqual((await getFeaturedAthletes()).map((a) => a.slug), ["alan-can", "jesus", "ana-ejemplo", "luis-ejemplo", "sofia-ejemplo", "diego-ejemplo", "paula-ejemplo"]);
});

test("portada: cifras de la temporada más reciente, con corte y ceros reales", async () => {
  const h = await getResultHighlights(new Date("2026-12-05T12:00:00-06:00"));
  assert.equal(h?.season, 2026);
  assert.ok(h?.cutoff?.includes("2026"));
  // r2 y r3 publicados; r4 de atleta retirado y r5 en borrador no cuentan.
  assert.deepEqual(h?.metrics.map((m) => m.value), [2, 2, 1]);
  // Temporada cerrada: sin fecha de corte. Podios = 1 (r1, 1.er lugar de categoría).
  const old = await getResultHighlights(new Date("2026-01-10T12:00:00-06:00"));
  assert.equal(old?.season, 2025);
  assert.equal(old?.cutoff, undefined);
  assert.deepEqual(old?.metrics.map((m) => m.value), [1, 1, 1]);
  assert.equal(await getResultHighlights(new Date("2020-01-01")), undefined);
});
