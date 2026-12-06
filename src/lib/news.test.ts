import { test } from "node:test";
import assert from "node:assert/strict";
import { splitFeatured } from "./news.ts";

test("destacada marcada o la más reciente, sin duplicarla en el índice", () => {
  const a = { id: "a", featured: false }, b = { id: "b", featured: true }, c = { id: "c", featured: false };
  assert.deepEqual(splitFeatured([a, b, c]), { featured: b, rest: [a, c] });
  assert.deepEqual(splitFeatured([a, c]), { featured: a, rest: [c] });
  assert.deepEqual(splitFeatured([]), { featured: undefined, rest: [] });
});
