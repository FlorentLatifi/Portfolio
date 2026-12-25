import assert from "node:assert/strict";
import { test } from "node:test";
import { match } from "../src/ui/search.ts";

const gjurme = { label: "Gjurmë", keywords: ["React", "GitHub Actions"] };

test("an empty search keeps every entry", () => {
  assert.deepEqual(match("  ", gjurme), {});
});

test("accents and capitals do not matter", () => {
  assert.deepEqual(match("GJURME", gjurme), {});
});

test("a technology finds the project and says which one matched", () => {
  assert.deepEqual(match("react", gjurme), { keyword: "React" });
  assert.deepEqual(match("gjurme actions", gjurme), { keyword: "GitHub Actions" });
});

test("words that are nowhere in the entry do not match", () => {
  assert.equal(match("angular", gjurme), null);
  assert.equal(match("react angular", gjurme), null);
});
