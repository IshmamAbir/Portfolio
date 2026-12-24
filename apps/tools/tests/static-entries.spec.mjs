import assert from "node:assert/strict";
import { test } from "node:test";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { prepareToolsSite } from "../scripts/postbuild.cjs";
import { compareLocales } from "../../../scripts/policy.mjs";
import { baseCompile } from "@intlify/message-compiler";

test("tools static output retains fonts/licenses and uses a distinct 404 shell", t => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), "tools-static-"));
  t.after(() => fs.rmSync(fixture, { recursive: true, force: true }));
  const root = path.join(fixture, "apps/tools");
  fs.mkdirSync(path.join(root, "dist"), { recursive: true });
  fs.mkdirSync(path.join(fixture, "public/fonts"), { recursive: true });
  fs.writeFileSync(path.join(fixture, "public/fonts/LICENSE.txt"), "license");
  const home = '<title>Directory only</title><meta name="description" content="Directory description"><meta property="og:url" content="https://tools.example-portfolio.com/"><script src="/assets/app.js"></script>';
  fs.writeFileSync(path.join(root, "dist/index.html"), home, "utf8");
  prepareToolsSite(root);
  assert.equal(fs.readFileSync(path.join(root, "dist/index.html"), "utf8"), home);
  assert.doesNotMatch(fs.readFileSync(path.join(root, "dist/404.html"), "utf8"), /og:url/);
  assert.equal(fs.readFileSync(path.join(root, "dist/CNAME"), "utf8"), "tools.example-portfolio.com\n");
  assert.ok(fs.existsSync(path.join(root, "dist/.nojekyll")));
  assert.equal(fs.readFileSync(path.join(root, "dist/fonts/LICENSE.txt"), "utf8"), "license");
  const feature = fs.readFileSync(path.join(root, "dist/json-formatter/index.html"), "utf8");
  assert.match(feature, /<title>JSON Formatter — Ishmam Abir Tools<\/title>/);
  assert.match(feature, /name="description" content="Format and validate JSON in your browser\."/);
  assert.match(feature, /property="og:url" content="https:\/\/tools.example-portfolio.com\/json-formatter\/"/);
  assert.match(feature, /src="\/assets\/app.js"/);
  assert.doesNotMatch(feature, /Directory only|Directory description/);
  const converter = fs.readFileSync(path.join(root, "dist/case-converter/index.html"), "utf8");
  assert.match(converter, /<title>Case Converter — Ishmam Abir Tools<\/title>/);
  assert.match(converter, /name="description" content="Change text case for writing, fun, and code in your browser\."/);
  assert.match(converter, /property="og:url" content="https:\/\/tools.example-portfolio.com\/case-converter\/"/);
  assert.match(converter, /src="\/assets\/app.js"/);
  assert.doesNotMatch(converter, /JSON Formatter|Directory only|Directory description/);
});

test("tools interface dictionaries retain matching shapes", () => {
  const read = locale => JSON.parse(fs.readFileSync(new URL(`../src/locales/${locale}.json`, import.meta.url), "utf8"));
  assert.deepEqual(compareLocales(read("en"), read("ja")), []);
  const compile = (value, key) => {
    if (typeof value === "string") baseCompile(value, { onError(error) { assert.fail(`${key}: ${error.message}`); } });
    else for (const [name, child] of Object.entries(value)) compile(child, `${key}.${name}`);
  };
  for (const locale of ["en", "ja"]) compile(read(locale), locale);
});
