const assert = require("node:assert/strict");
const { test, before } = require("node:test");
let readJsonFile;
before(async () => { ({ readJsonFile } = await import("../apps/tools/src/features/json-formatter/files.js")); });

const file = text => new Blob([text]);
test("local files decode strict UTF-8, retain BOM and do not validate syntax", async () => {
  for (const text of ['{"日本語":"😀"}', "broken JSON", "\ufeff{}", "a".repeat(1048576)]) assert.deepEqual(await readJsonFile(file(text)), { ok: true, text });
  assert.equal((await readJsonFile(new Blob([new Uint8Array([0xc3, 0x28])]))).error.code, "INVALID_UTF8");
});
test("file limit is checked before reads and failures contain no source details", async () => {
  let read = false;
  assert.equal((await readJsonFile({ size: 1048577, arrayBuffer() { read = true; } })).error.code, "FILE_TOO_LARGE");
  assert.equal(read, false);
  assert.deepEqual(await readJsonFile({ size: 1, arrayBuffer() { throw new Error("private filename"); } }), { ok: false, error: { code: "FILE_READ_FAILED" } });
});
