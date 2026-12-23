const assert = require("node:assert/strict");
const { test } = require("node:test");
let formatJson, validateJson, JSON_LIMITS, JSON_PREVIEW_LIMITS;
const { before } = require("node:test");
before(async () => { ({ formatJson, validateJson, JSON_LIMITS, JSON_PREVIEW_LIMITS } = await import("../apps/tools/src/features/json-formatter/formatter.js")); });

const bytes = text => new TextEncoder().encode(text).length;
const code = (result, expected) => { assert.equal(result.ok, false); assert.equal(result.error.code, expected); assert.equal(result.output, undefined); };

test("formatter preserves original literals, member order, duplicates and escapes", () => {
  const source = String.raw`{ "2":9007199254740993,"1":1e+03,"a":-0,"a":1e400,"s":"\u65e5\\\" / 😀","empty":[{},[]] }`;
  const compact = String.raw`{"2":9007199254740993,"1":1e+03,"a":-0,"a":1e400,"s":"\u65e5\\\" / 😀","empty":[{},[]]}`;
  for (const indent of ["2", "4", "tab"]) {
    const result = formatJson(source, { indent });
    assert.equal(result.ok, true);
    assert.equal(result.inputBytes, bytes(source));
    assert.equal(result.outputBytes, bytes(result.output));
    assert.equal(formatJson(result.output, { indent }).output, result.output);
    assert.equal(formatJson(result.output, { mode: "minify" }).output, compact);
    assert.ok(result.output.includes("\n" + (indent === "tab" ? "\t" : " ".repeat(Number(indent))) + '"2": 9007199254740993'));
  }
  assert.equal(formatJson('{"a":[1,true,null]}').output, '{\n  "a": [\n    1,\n    true,\n    null\n  ]\n}');
  for (const source of ['""', "null", "false", "-0", "1e400", '"日本語"', String.raw`"\uDEAD"`]) {
    assert.equal(formatJson(source).output, source);
    assert.deepEqual(validateJson(source), { ok: true, inputBytes: bytes(source) });
  }
});

test("strict validation, options and UTF-16 reject without leaking input", () => {
  for (const source of [undefined, null, 42, "{}{}", "[1,]", "/*x*/{}", "NaN", "undefined", "\ufeff{}", "\u00a0", '"\ud800"', '"\udc00"']) code(validateJson(source), "INVALID_JSON");
  for (const source of ["", " \r\n\t"]) code(validateJson(source), "EMPTY_INPUT");
  for (const options of [{ mode: "repair" }, { indent: 2 }, { indent: "8" }, null]) code(formatJson("{}", options), "INVALID_OPTIONS");
  assert.equal(formatJson('"😀"').ok, true);
});

test("inclusive input and nesting limits count UTF-8 and ignore string containers", () => {
  const exact = '"' + "a".repeat(JSON_LIMITS.inputBytes - 2) + '"';
  assert.equal(bytes(exact), JSON_LIMITS.inputBytes);
  assert.equal(validateJson(exact).ok, true);
  code(validateJson(exact + " "), "INPUT_TOO_LARGE");
  const multibyte = '"' + "日".repeat(349525) + '"';
  assert.equal(bytes(multibyte), JSON_LIMITS.inputBytes + 1);
  code(validateJson(multibyte), "INPUT_TOO_LARGE");
  assert.equal(validateJson("[".repeat(128) + String.raw`"[\"]"` + "]".repeat(128)).ok, true);
  code(validateJson("[".repeat(129) + "0" + "]".repeat(129)), "MAX_DEPTH_EXCEEDED");
});

test("output cap is inclusive with no partial result", () => {
  // 128 containers, 127 indentation steps, plus a tunable string at the leaf.
  const prefix = "[".repeat(128), suffix = "]".repeat(128);
  // Repeated deepest siblings expand compact input without exceeding the input cap.
  const count = 8000;
  const expandedBytes = 66049 + (count - 1) * 515;
  const padding = JSON_LIMITS.outputBytes - expandedBytes - 1;
  const exact = prefix + '"' + "a".repeat(padding) + '",' + Array(count - 1).fill("0").join(",") + suffix;
  assert.ok(bytes(exact) < JSON_LIMITS.inputBytes);
  const result = formatJson(exact, { indent: "4" });
  assert.equal(result.ok, true);
  assert.equal(result.outputBytes, JSON_LIMITS.outputBytes);
  code(formatJson(exact.replace('"a', '"aa'), { indent: "4" }), "OUTPUT_TOO_LARGE");
});

test("bounded preview keeps full output and counts lines without splitting surrogate pairs", () => {
  assert.deepEqual(JSON_PREVIEW_LIMITS, { lines: 1000, characters: 16384 });
  const small = formatJson('{"a":[1,true]}');
  assert.equal(small.preview, small.output);
  assert.equal(small.previewTruncated, false);
  assert.equal(small.outputLines, small.output.split("\n").length);
  const wide = formatJson("[" + Array(2000).fill("0").join(",") + "]");
  assert.equal(wide.outputLines, 2002);
  assert.equal(wide.preview.split("\n").length, 1000);
  assert.equal(wide.preview, wide.output.split("\n").slice(0, 1000).join("\n"));
  assert.equal(wide.previewTruncated, true);
  assert.equal(wide.outputBytes, bytes(wide.output));
  assert.equal(JSON.parse(wide.output).length, 2000);
  for (const length of [16382, 16383, 16384, 16385]) {
    const source = '"' + "a".repeat(length - 2) + '"';
    const value = formatJson(source, { mode: "minify" });
    assert.equal(value.output, source);
    assert.equal(value.preview, source.slice(0, 16384));
    assert.equal(value.previewTruncated, length > 16384);
    assert.equal(value.outputLines, 1);
  }
  const emoji = formatJson('"' + "a".repeat(16382) + '😀"');
  assert.equal(emoji.preview, '"' + "a".repeat(16382));
  assert.equal(emoji.output.endsWith('😀"'), true);
  assert.equal(emoji.previewTruncated, true);
  for (const count of [998, 999]) {
    const result = formatJson("[" + Array(count).fill("0").join(",") + "]");
    assert.equal(result.outputLines, count + 2);
    assert.equal(result.previewTruncated, count === 999);
  }
});
