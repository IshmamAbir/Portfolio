const assert = require("node:assert/strict");
const { test, before } = require("node:test");

let convertCase, CASE_MODES, CASE_LIMITS, CASE_PREVIEW_LIMITS;
before(async () => { ({ convertCase, CASE_MODES, CASE_LIMITS, CASE_PREVIEW_LIMITS } = await import("../apps/tools/src/features/case-converter/converter.js")); });
const output = (text, mode, options) => {
  const result = convertCase(text, mode, options);
  assert.equal(result.ok, true, JSON.stringify(result));
  return result.output;
};

test("case registry is immutable and orders all three groups", () => {
  assert.deepEqual(CASE_MODES.map(m => m.id), ["upper", "lower", "sentence", "capitalized", "title", "alternating", "inverse", "random", "smallcaps", "camel", "pascal", "snake", "constant", "kebab", "train", "dot"]);
  assert.deepEqual(CASE_MODES.map(m => m.group), [...Array(5).fill("writing"), ...Array(4).fill("fun"), ...Array(7).fill("developer")]);
  assert.ok(Object.isFrozen(CASE_MODES) && CASE_MODES.every(Object.isFrozen));
  assert.ok(CASE_MODES.every(m => m.labelKey === `case_converter.modes.${m.id}`));
  assert.deepEqual(CASE_LIMITS, { inputBytes: 1048576, outputBytes: 2097152 });
  assert.deepEqual(CASE_PREVIEW_LIMITS, { lines: 1000, characters: 16384 });
});

test("all sixteen modes follow the independent acceptance fixtures", () => {
  const fixtures = [
    ["Straße", "upper", "STRASSE"], ["Hello WORLD!", "lower", "hello world!"],
    ["hELLO WORLD. hOW ARE YOU?", "sentence", "Hello world. How are you?"],
    ["don't STOP", "capitalized", "Don't Stop"], ["a walk with the dog", "title", "A Walk with the Dog"],
    ["hello world", "alternating", "hElLo WoRlD"], ["Hello!", "inverse", "hELLO!"],
    ["Ab日本!", "random", "ab日本!", { rng: () => 0 }], ["Hello 日本", "smallcaps", "ʜᴇʟʟᴏ 日本"],
    ["hello_world-test", "camel", "helloWorldTest"], ["hello_world-test", "pascal", "HelloWorldTest"],
    ["XMLHttpRequest", "snake", "xml_http_request"], ["HTTP2Server", "constant", "HTTP2_SERVER"],
    ["hello world", "kebab", "hello-world"], ["hello world", "train", "Hello-World"], ["hello world", "dot", "hello.world"],
  ];
  for (const [text, mode, expected, options] of fixtures) assert.equal(output(text, mode, options), expected, mode);
});

test("writing preserves separators and uses documented mechanical boundaries", () => {
  assert.equal(output('hELLO 3.14world.") nEXT!\n日本aBC?no YES。 」 tEST', "sentence"), 'Hello 3.14world.") Next!\n日本Abc?no yes。 」 Test');
  assert.equal(output("don't STOP rock’n’ROLL foo-BAR", "capitalized"), "Don't Stop Rock’n’roll Foo-Bar");
  assert.equal(output("the CAT in the HAT\nan AND or\na: the end", "title"), "The Cat in the Hat\nAn and Or\nA: the End");
  assert.equal(output("a \t!💡日本", "upper"), "A \t!💡日本");
  assert.equal(output("ΟΣ", "lower"), "ος");
  assert.equal(output("İ'ABC", "capitalized"), "I\u0307'abc");
  assert.equal(output("a İ’ABC the end", "title"), "A I\u0307’abc the End");
});

test("developer tokens preserve Unicode and marks without normalization", () => {
  for (const [text, expected] of [
    ["XMLHttpRequest", "xmlHttpRequest"], ["HTTP2Server", "http2Server"], ["123 hello", "123Hello"],
    ["hello💡world", "helloWorld"], ["École CLIENT", "écoleClient"], ["e\u0301cole client", "e\u0301coleClient"],
    ["日本語 テスト", "日本語テスト"], ["don't...foo\u200dBar", "donTFooBar"],
    ["a\u0301Bcd", "a\u0301Bcd"], ["AB\u0301Cd", "ab\u0301Cd"], ["\u0301\u0302", "\u0301\u0302"],
    ["𐐀𐐨 Test", "𐐨𐐨Test"], ["aǅword", "aǄword"],
  ]) assert.equal(output(text, "camel"), expected, text);
  assert.equal(output("---___", "camel"), "");
  assert.equal(output("💡", "camel"), "");
  assert.equal(output("💡", "upper"), "💡");
});

test("line processing normalizes endings and resets only eligible positions", () => {
  assert.equal(output("first line\r\n\rsecond line\r", "camel", { perLine: true }), "firstLine\n\nsecondLine\n");
  assert.equal(output("first line\nsecond line", "camel"), "firstLineSecondLine");
  assert.equal(output("A日本B💡C", "alternating"), "a日本B💡c");
  assert.equal(output("a\nb\n", "alternating"), "a\nB\n");
  assert.equal(output("a\nb\n", "alternating", { perLine: true }), "a\nb\n");
  assert.equal(output("ßa", "alternating"), "ßA");
  assert.equal(output("ẞß", "inverse"), "ßSS");
  assert.equal(output("QSXé日本", "smallcaps"), "qsxé日本");
  for (const mode of CASE_MODES) for (const text of ["", " \t\n"]) assert.equal(output(text, mode.id), "");
});

test("random consumes one validated sample per cased scalar only", () => {
  let calls = 0;
  assert.equal(output("Ab日本!💡\u0301𐐨", "random", { rng: () => { calls++; return 0.75; } }), "AB日本!💡\u0301𐐀");
  assert.equal(calls, 3);
  for (const value of [-1, 1, NaN, Infinity, "0"]) assert.equal(convertCase("a", "random", { rng: () => value }).error.code, "INVALID_OPTIONS");
  assert.equal(convertCase("a", "random", { rng: () => { throw Error("private"); } }).error.code, "PROCESSING_FAILED");
  assert.deepEqual(convertCase("a", "random", { rng: () => { throw { caseCode: "private" }; } }), { ok: false, error: { code: "PROCESSING_FAILED" } });
});

test("Fun styles preserve even cased combining marks without consuming positions", () => {
  const text = "A\u0345B";
  assert.equal(output(text, "alternating"), "a\u0345B");
  assert.equal(output(text, "inverse"), "a\u0345b");
  assert.equal(output(text, "smallcaps"), "ᴀ\u0345ʙ");
  let calls = 0;
  assert.equal(output(text, "random", { rng: () => { calls++; return 0.75; } }), "A\u0345B");
  assert.equal(calls, 2);
});

test("invalid inputs/options/Unicode return safe structured failures", () => {
  assert.equal(convertCase(null, "lower").error.code, "INVALID_INPUT");
  for (const options of [null, [], false, "", { perLine: "true" }, { rng: 2 }]) assert.equal(convertCase("text", "lower", options).error.code, "INVALID_OPTIONS");
  assert.equal(convertCase("text", "unknown").error.code, "INVALID_OPTIONS");
  for (const text of ["\ud800", "\udc00", "x\ud800z"]) assert.equal(convertCase(text, "lower").error.code, "INVALID_UNICODE");
  assert.equal(output("Iİ", "lower", { locale: "ja" }), output("Iİ", "lower", { locale: "en" }));
});

test("inclusive UTF-8 input/output bounds reject expansions without partial output", () => {
  const exact = convertCase("é".repeat(524288), "lower");
  assert.equal(exact.ok, true);
  assert.equal(exact.inputBytes, CASE_LIMITS.inputBytes);
  assert.equal(convertCase("é".repeat(524288) + "a", "lower").error.code, "INPUT_TOO_LARGE");
  const crlf = convertCase("\r\n".repeat(524288), "upper");
  assert.equal(crlf.inputBytes, CASE_LIMITS.inputBytes);
  assert.equal(crlf.output, "");
  const expanded = convertCase("a".repeat(699050) + "ss", "smallcaps");
  assert.equal(expanded.ok, true);
  assert.equal(expanded.outputBytes, CASE_LIMITS.outputBytes);
  assert.deepEqual(convertCase("a".repeat(699051), "smallcaps"), { ok: false, error: { code: "OUTPUT_TOO_LARGE", limitBytes: CASE_LIMITS.outputBytes } });
});

test("preview stops at either cap, preserves surrogate pairs and complete output", () => {
  for (const [text, preview, truncated] of [
    ["a".repeat(16384), "a".repeat(16384), false], ["a".repeat(16385), "a".repeat(16384), true],
    ["a".repeat(16383) + "💡", "a".repeat(16383), true],
    ["a\n".repeat(999) + "z", "a\n".repeat(999) + "z", false],
    ["a\n".repeat(1000), "a\n".repeat(999) + "a", true],
  ]) {
    const result = convertCase(text, "lower");
    assert.equal(result.output, text);
    assert.equal(result.preview, preview);
    assert.equal(result.previewTruncated, truncated);
    assert.equal(result.outputBytes, new TextEncoder().encode(text).length);
  }
});

test("long punctuation without a sentence boundary completes in bounded time", async () => {
  const { Worker } = require("node:worker_threads");
  const { pathToFileURL } = require("node:url");
  const url = pathToFileURL(require("node:path").resolve("apps/tools/src/features/case-converter/converter.js")).href;
  const worker = new Worker(`const { parentPort } = require('node:worker_threads'); import(${JSON.stringify(url)}).then(({convertCase}) => { const text = 'a' + '.'.repeat(100000) + 'z'; parentPort.postMessage(convertCase(text, 'sentence').output === 'A' + '.'.repeat(100000) + 'z'); });`, { eval: true });
  let timer;
  try {
    const value = await new Promise((resolve, reject) => {
      worker.once("message", resolve);
      worker.once("error", reject);
      timer = setTimeout(() => reject(Error("Sentence boundary scan exceeded 3 seconds")), 3000);
    });
    assert.equal(value, true);
  } finally { clearTimeout(timer); await worker.terminate(); }
});
