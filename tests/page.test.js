import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import config from "../vite.config.ts";
import { recommenders } from "../src/data/cinetaste.ts";
import { expandSources } from "../src/data/sources.ts";

const root = new URL("../", import.meta.url);
const source = readFileSync(new URL("index.html", root), "utf8");
const fill = config.plugins[0].transformIndexHtml.handler;
const page = fill(source);
const all = (pattern) => [...page.matchAll(pattern)].map((found) => found[1]);

test("every generated section is filled in", () => {
  assert.doesNotMatch(page, /render:|"source:|undefined|NaN/);
  assert.throws(() => fill("<!-- render:nothing -->"), /unknown section "nothing"/);
});

test("every link inside the page has a target", () => {
  const ids = all(/\sid="([^"]+)"/g);
  assert.equal(new Set(ids).size, ids.length, "an id is used twice");
  for (const target of all(/href="#([^"]+)"/g)) assert.ok(ids.includes(target), `#${target}`);
});

test("every picture exists, has a size and an alt text", () => {
  for (const tag of all(/(<img\b[^>]*>)/g)) {
    assert.match(tag, /\swidth="\d+"/, tag);
    assert.match(tag, /\sheight="\d+"/, tag);
    assert.match(tag, /\salt="/, tag);
  }
  const files = all(/(\/img\/[\w./-]+)/g);
  assert.ok(files.length > 0);
  for (const file of files) assert.ok(existsSync(new URL(`public${file}`, root)), file);
});

test("a source link points at a fixed commit, and at the line in Markdown files", () => {
  const link = expandSources('"source:cinetaste/README.md#L88"');
  assert.match(link, /\/blob\/[0-9a-f]{40}\/README\.md\?plain=1#L88"$/);
  assert.throws(() => expandSources('"source:other/README.md"'), /Unknown source repository/);
});

test("the large figure says what the data says", () => {
  const own = recommenders.find((r) => r.own);
  assert.deepEqual(all(/class="figure">([^<]+)</g), [`${Math.round(own.hitRate * 100)}%`]);
});
