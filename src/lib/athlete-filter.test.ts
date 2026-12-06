import { test } from "node:test";
import assert from "node:assert/strict";
import { ALL, countOptions, filterAthletes } from "./athlete-filter.ts";

const list = [
  { id: "a", specialties: ["10k", "21k"], category: "libre" },
  { id: "b", specialties: ["21k", "42k"], category: "libre" },
  { id: "c", specialties: ["5k"], category: "juvenil" },
  { id: "d", specialties: ["10k"], category: "master" },
];
const specialties = [ALL, "5k", "10k", "21k", "42k", "trail"].map((id) => ({ id, label: id }));
const categories = [ALL, "juvenil", "libre", "master"].map((id) => ({ id, label: id }));
const ids = (l: { id: string }[]) => l.map((a) => a.id);

test("Todas en ambos grupos devuelve todo en el orden original", () => {
  assert.deepEqual(ids(filterAthletes(list, { specialty: ALL, category: ALL })), ["a", "b", "c", "d"]);
});

test("especialidad coincide si está en la lista del atleta", () => {
  assert.deepEqual(ids(filterAthletes(list, { specialty: "21k", category: ALL })), ["a", "b"]);
});

test("grupos combinados con AND, incluido el resultado vacío", () => {
  assert.deepEqual(ids(filterAthletes(list, { specialty: "10k", category: "libre" })), ["a"]);
  assert.deepEqual(filterAthletes(list, { specialty: "42k", category: "juvenil" }), []);
});

test("contadores: cada grupo cuenta aplicando solo el otro", () => {
  const c = countOptions(list, { specialty: "10k", category: "libre" }, specialties, categories);
  assert.deepEqual(c.specialty, { all: 2, "5k": 0, "10k": 1, "21k": 2, "42k": 1, trail: 0 });
  assert.deepEqual(c.category, { all: 2, juvenil: 0, libre: 1, master: 1 });
});
