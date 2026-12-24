import assert from "node:assert/strict";
import { test } from "node:test";
import { toolCatalog, toolHref, toolShortcuts } from "./catalog.mjs";

test("catalog contains the two planned tools with localized copy and SVGs", () => {
  assert.deepEqual(toolCatalog.map(tool => tool.id), ["json-formatter", "case-converter"]);
  assert.equal(toolCatalog[0].description.en, "Format and minify JSON.");
  assert.equal(toolCatalog[1].description.en, "Change text case for writing, fun, and code.");
  for (const tool of toolCatalog) {
    assert.equal(tool.status, "available");
    assert.equal(tool.path, `/${tool.id}/`);
    assert.match(tool.iconPath, /^M/);
    for (const locale of ["en", "ja"]) {
      assert.ok(tool.name[locale]);
      assert.ok(tool.description[locale]);
    }
  }
});

test("shortcuts preserve order, cap at four, and resolve planned versus available URLs", () => {
  const origin = "https://tools.example-portfolio.com";
  assert.equal(toolHref(toolCatalog[0], origin), origin + "/json-formatter/");
  assert.equal(toolHref(toolCatalog[1], origin), origin + "/case-converter/");
  assert.equal(toolHref({ id: "future", status: "coming-soon", path: null }, origin), origin + "/#future");
  const five = Array.from({ length: 5 }, (_, id) => ({ id }));
  assert.deepEqual(toolShortcuts(five), five.slice(0, 4));
  assert.equal(toolShortcuts().length, 2);
});
