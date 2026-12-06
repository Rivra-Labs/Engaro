import { test } from "node:test";
import assert from "node:assert/strict";
import { featuredBests, joinLabels, sortPersonalBests, sortPreparations } from "./athlete-profile.ts";

const pb = (id: string, distanceMeters?: number, featured?: boolean) => ({ id, eventLabel: id, distanceMeters, timeSeconds: 1, featured });

test("marcas de menor a mayor distancia; sin distancia al final", () => {
  const ids = sortPersonalBests([pb("trail"), pb("21k", 21097), pb("5k", 5000), pb("otra")]).map((p) => p.id);
  assert.deepEqual(ids, ["5k", "21k", "trail", "otra"]);
});

test("franja: destacadas si las hay, si no las tres primeras", () => {
  assert.deepEqual(featuredBests([pb("42k", 42195, true), pb("5k", 5000)]).map((p) => p.id), ["42k"]);
  assert.deepEqual(featuredBests([pb("a", 4), pb("b", 3), pb("c", 2), pb("d", 1)]).map((p) => p.id), ["d", "c", "b"]);
});

test("preparaciones activas primero", () => {
  const list = [
    { id: "c", title: "", distanceLabel: "", status: "completed" as const },
    { id: "p", title: "", distanceLabel: "", status: "planned" as const },
    { id: "a", title: "", distanceLabel: "", status: "active" as const },
  ];
  assert.deepEqual(sortPreparations(list).map((p) => p.id), ["a", "p", "c"]);
});

test("especialidades en una frase", () => {
  assert.equal(joinLabels(["10 km", "Medio maratón"]), "10 km y medio maratón");
  assert.equal(joinLabels(["Trail"]), "Trail");
});
