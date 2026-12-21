const assert = require("node:assert/strict");
const { test } = require("node:test");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

test("frontend lint blocks service/UI coupling, direct view fetch, and Setup Stores", async () => {
  const { ESLint } = await import("eslint");
  const eslint = new ESLint();
  for (const [filePath, code] of [
    ["src/services/invalid.js", 'import Header from "@/components/AppHeader.vue"; export default Header;'],
    ["src/views/Invalid.vue", '<script>export default {mounted() { fetch("/data"); }}</script>'],
    ["src/stores/invalid.js", 'import {defineStore} from "pinia"; export const useInvalid = defineStore("invalid", () => ({}));'],
  ]) {
    const [result] = await eslint.lintText(code, { filePath });
    assert.ok(result.errorCount > 0, `${filePath} must violate a boundary`);
  }
  const [safe] = await eslint.lintText('import {defineStore} from "pinia"; export const useSafe = defineStore("safe", {state: () => ({})});', { filePath: "src/stores/safe.js" });
  assert.equal(safe.errorCount, 0, JSON.stringify(safe.messages));
});

test("source policy rejects setup SFCs and unequal locale shapes", async () => {
  const { checkVueSource, compareLocales } = await import("../scripts/policy.mjs");
  assert.deepEqual(checkVueSource('<script>export default {data: () => ({})}</script>'), []);
  assert.ok(checkVueSource('<script setup>const value = 1;</script>').length > 0);
  assert.deepEqual(compareLocales({ ui: { copy: "Copy" } }, { ui: { copy: "Copy translated" } }), []);
  assert.ok(compareLocales({ ui: { copy: "Copy" } }, { ui: {} }).length > 0);
  assert.ok(compareLocales({ ui: "Copy" }, { ui: {} }).length > 0);
});

test("documentation checks catch broken local links but allow planned paths in code blocks", async (t) => {
  const { checkMarkdownLinks } = await import("../scripts/policy.mjs");
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-links-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.writeFileSync(path.join(root, "present.md"), "# Present\n", "utf8");
  assert.deepEqual(checkMarkdownLinks(root, "index.md", "[Good](present.md#present)\n[Web](https://example.test)\n```md\n[Planned](future.md)\n```"), []);
  assert.ok(checkMarkdownLinks(root, "index.md", "[Bad](missing.md)").length > 0);
});

test("repository source, locale shape, and documentation obey project policy", async () => {
  const { inspectPolicy } = await import("../scripts/policy.mjs");
  assert.deepEqual(inspectPolicy(process.cwd()), []);
});
