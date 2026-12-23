import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { formatJson, JSON_PREVIEW_LIMITS } from "../../src/features/json-formatter/formatter.js";
const dictionaries = Object.fromEntries(["en", "ja"].map(locale => [locale, JSON.parse(readFileSync(new URL(`../../src/locales/${locale}.json`, import.meta.url), "utf8"))]));
async function initialize(page, info) {
  await page.addInitScript(({ locale, theme }) => {
    localStorage.setItem("tools-locale", locale);
    localStorage.setItem("tools-theme", theme);
  }, info.project.metadata);
  await page.goto("/json-formatter/");
  return dictionaries[info.project.metadata.locale].json_formatter;
}

test("large result preview stays bounded while copy and download retain exact output", async ({ page }, info) => {
  const m = await initialize(page, info);
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async text => { window.copiedResult = text; } } }));
  const fixtures = [
    ["format", '{"a":9007199254740993,"a":1e+03,"items":[' + Array(2000).fill('"日本語😀"').join(",") + "]}"],
    ["minify", '"' + "a".repeat(16382) + "😀".repeat(4000) + '"'],
  ];
  for (const [mode, input] of fixtures) {
    const expected = formatJson(input, { mode });
    await page.locator("#json-input").fill(input);
    await page.getByRole("button", { name: m[mode], exact: true }).click();
    await expect(page.locator(".preview-notice")).toBeVisible();
    await expect(page.locator(".preview-notice")).toHaveText(m.preview_notice);
    await expect(page.locator("#json-output")).toHaveValue(expected.preview);
    expect((await page.locator("#json-output").inputValue()).length).toBeLessThanOrEqual(JSON_PREVIEW_LIMITS.characters);
    await expect(page.locator("#json-output")).toHaveAttribute("aria-describedby", "json-preview-note");
    await expect(page.locator(".byte-count").last()).toHaveText(m.bytes.replace("{count}", String(expected.outputBytes)));
    await page.getByRole("button", { name: m.copy, exact: true }).click();
    expect(await page.evaluate(() => window.copiedResult)).toBe(expected.output);
    const pending = page.waitForEvent("download");
    await page.getByRole("button", { name: m.download, exact: true }).click();
    const download = await pending;
    expect(readFileSync(await download.path()).equals(Buffer.from(expected.output))).toBe(true);
  }
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: () => Promise.reject(new Error("mock clipboard rejection")) } }));
  await page.getByRole("button", { name: m.copy, exact: true }).click();
  await expect(page.getByRole("alert")).toHaveText(m.messages.COPY_FAILED_PREVIEW);
  await page.locator("#json-input").fill("{}");
  await page.getByRole("button", { name: m.format, exact: true }).click();
  await expect(page.locator("#json-output")).toHaveValue("{}");
  await expect(page.locator(".preview-notice")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
});

test("pending file import visibly disables processing and latest input remains authoritative", async ({ page }, info) => {
  const m = await initialize(page, info);
  const input = page.locator("#json-input");
  await input.fill("null");
  await page.getByRole("button", { name: m.format, exact: true }).click();
  await page.evaluate(() => {
    window.pendingReads = [];
    File.prototype.arrayBuffer = () => new Promise((resolve, reject) => window.pendingReads.push({ resolve, reject }));
  });
  const open = () => page.locator('input[type="file"]').setInputFiles({ name: "synthetic-delayed.json", mimeType: "application/json", buffer: Buffer.from("true") });
  await open();
  for (const action of ["format", "minify", "validate"]) await expect(page.getByRole("button", { name: m[action], exact: true })).toBeDisabled();
  await expect(page.getByRole("status")).toHaveText(m.messages.FILE_READING);
  await open();
  await page.evaluate(() => window.pendingReads.shift().resolve(new TextEncoder().encode("false").buffer));
  await expect(page.getByRole("button", { name: m.format, exact: true })).toBeDisabled();
  await page.evaluate(() => window.pendingReads.shift().resolve(new TextEncoder().encode("true").buffer));
  await expect(input).toHaveValue("true");
  await expect(page.getByRole("button", { name: m.format, exact: true })).toBeEnabled();
  for (const mutation of ["clear", "edit", "sample", "indent"]) {
    await open();
    if (mutation === "clear") await page.getByRole("button", { name: m.clear, exact: true }).click();
    if (mutation === "edit") await input.fill("null");
    if (mutation === "sample") await page.getByRole("button", { name: m.sample, exact: true }).click();
    if (mutation === "indent") await page.locator("#json-indent").selectOption("4");
    const current = await input.inputValue();
    await expect(page.getByRole("button", { name: m.format, exact: true })).toBeEnabled();
    await page.evaluate(() => window.pendingReads.shift().resolve(new TextEncoder().encode('"stale"').buffer));
    await expect(input).toHaveValue(current);
  }
  await input.fill("{}");
  await page.getByRole("button", { name: m.format, exact: true }).click();
  await expect(page.locator("#json-output")).toHaveValue("{}");
  await open();
  await page.evaluate(() => window.pendingReads.shift().reject(new Error("mock read rejection")));
  await expect(page.getByRole("alert")).toHaveText(m.messages.FILE_READ_FAILED);
  await expect(page.locator("#json-output")).toHaveValue("{}");
  await expect(page.getByRole("button", { name: m.format, exact: true })).toBeEnabled();
});

async function controlWorkers(page) {
  await page.evaluate(() => {
    window.mockWorkers = [];
    window.Worker = class {
      constructor() { window.mockWorkers.push(this); this.terminated = false; }
      postMessage(request) { this.request = request; }
      terminate() { this.terminated = true; }
      complete(result) { this.onmessage?.({ data: { id: this.request.id, result } }); }
    };
  });
}

test("mocked worker cancellation prevents stale results after every replacing action", async ({ page }, info) => {
  const m = await initialize(page, info);
  await controlWorkers(page);
  const input = page.locator("#json-input"), output = page.locator("#json-output");
  for (const mutation of ["clear", "edit", "indent", "sample", "file", "pagehide", "navigation"]) {
    await input.fill("{}");
    await page.getByRole("button", { name: m.format, exact: true }).click();
    expect(await page.evaluate(() => window.mockWorkers.length)).toBeGreaterThan(0);
    await expect(page.getByRole("status")).toHaveText(m.messages.PROCESSING);
    for (const action of ["format", "minify", "validate"]) await expect(page.getByRole("button", { name: m[action], exact: true })).toBeDisabled();
    if (mutation === "clear") await page.getByRole("button", { name: m.clear, exact: true }).click();
    if (mutation === "edit") await input.fill("false");
    if (mutation === "indent") await page.locator("#json-indent").selectOption("4");
    if (mutation === "sample") await page.getByRole("button", { name: m.sample, exact: true }).click();
    if (mutation === "file") {
      await page.locator('input[type="file"]').setInputFiles({ name: "replacement.json", mimeType: "application/json", buffer: Buffer.from("true") });
      await expect(input).toHaveValue("true");
    }
    if (mutation === "pagehide") await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent("pagehide", { persisted: true })));
    if (mutation === "navigation") await page.getByRole("link", { name: m.back, exact: true }).click();
    await expect.poll(() => page.evaluate(() => window.mockWorkers.at(-1).terminated), { message: mutation }).toBe(true);
    const current = mutation === "navigation" ? "" : await input.inputValue();
    await page.evaluate(result => window.mockWorkers.at(-1).complete(result), formatJson('"stale"'));
    if (mutation === "navigation") await page.goBack();
    await expect(input).toHaveValue(current);
    await expect(output).toHaveValue("");
  }
  await input.fill("null");
  await page.getByRole("button", { name: m.format, exact: true }).click();
  await page.evaluate(result => window.mockWorkers.at(-2).complete(result), formatJson('"older"'));
  await expect(output).toHaveValue("");
  await page.evaluate(result => window.mockWorkers.at(-1).complete(result), formatJson("null"));
  await expect(output).toHaveValue("null");
  await expect(page.getByRole("button", { name: m.copy, exact: true })).toBeEnabled();
});

test("worker startup and runtime failures preserve input and allow retry", async ({ page }, info) => {
  const m = await initialize(page, info);
  const input = page.locator("#json-input"), output = page.locator("#json-output");
  await page.evaluate(() => { window.Worker = class { constructor() { throw new Error("mock worker startup failure"); } }; });
  await input.fill("true");
  await page.getByRole("button", { name: m.format, exact: true }).click();
  await expect(output).toHaveValue("");
  await expect(page.getByRole("alert")).toHaveText(m.messages.PROCESSING_FAILED);
  await expect(input).toHaveValue("true");
  await controlWorkers(page);
  for (const kind of ["onerror", "onmessageerror"]) {
    await page.getByRole("button", { name: m.format, exact: true }).click();
    await page.evaluate(kind => window.mockWorkers.at(-1)[kind]({ preventDefault() {} }), kind);
    await expect(page.getByRole("alert")).toHaveText(m.messages.PROCESSING_FAILED);
    await expect(input).toHaveValue("true");
    await expect(output).toHaveValue("");
    expect(await page.evaluate(() => window.mockWorkers.at(-1).terminated)).toBe(true);
  }
  await page.getByRole("button", { name: m.format, exact: true }).click();
  await page.evaluate(result => window.mockWorkers.at(-1).complete(result), formatJson("true"));
  await expect(output).toHaveValue("true");
});

test("native worker asset failure recovers without transmitting editor content", async ({ page }, info) => {
  const m = await initialize(page, info);
  const requests = [];
  page.on("request", request => requests.push(request));
  const marker = "synthetic-worker-local-491372";
  const source = '"' + marker + '"';
  await page.route("**/*formatter.worker*.js", route => route.abort("failed"));
  await page.locator("#json-input").fill(source);
  await page.getByRole("button", { name: m.format, exact: true }).click();
  await expect(page.getByRole("alert")).toHaveText(m.messages.PROCESSING_FAILED);
  await expect(page.locator("#json-input")).toHaveValue(source);
  await expect(page.locator("#json-output")).toHaveValue("");
  await page.unroute("**/*formatter.worker*.js");
  await page.getByRole("button", { name: m.format, exact: true }).click();
  await expect(page.locator("#json-output")).toHaveValue(source);
  expect(requests.some(request => request.url().includes("formatter.worker"))).toBe(true);
  for (const request of requests) {
    expect(request.url()).not.toContain(marker);
    expect(request.postData() || "").not.toContain(marker);
    expect(JSON.stringify(await request.allHeaders())).not.toContain(marker);
    expect(new URL(request.url()).hostname).toBe("127.0.0.1");
  }
});

test("oversized editor input is rejected before creating or posting to a worker", async ({ page }, info) => {
  const m = await initialize(page, info);
  await controlWorkers(page);
  for (const [character, count] of [["a", 2097152], ["日", 349526]]) {
    expect(Buffer.byteLength(character.repeat(count))).toBeGreaterThan(1048576);
    await page.evaluate(({ character, count }) => {
      const input = document.querySelector("#json-input");
      input.value = character.repeat(count);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }, { character, count });
    await page.getByRole("button", { name: m.format, exact: true }).click();
    expect(await page.evaluate(() => window.mockWorkers.length)).toBe(0);
    await expect(page.getByRole("alert")).toHaveText(m.messages.INPUT_TOO_LARGE);
    await expect(page.locator("#json-output")).toHaveValue("");
  }
});

test("Clear immediately releases download URLs with a controlled pending timer", async ({ page }, info) => {
  const m = await initialize(page, info);
  await page.evaluate(() => {
    window.revokedDownloads = [];
    const create = URL.createObjectURL.bind(URL), revoke = URL.revokeObjectURL.bind(URL), schedule = window.setTimeout.bind(window);
    URL.createObjectURL = blob => { window.lastDownloadUrl = create(blob); return window.lastDownloadUrl; };
    URL.revokeObjectURL = url => { window.revokedDownloads.push(url); revoke(url); };
    window.setTimeout = (callback, delay, ...args) => schedule(callback, window.lastDownloadUrl && delay === 1000 ? 60000 : delay, ...args);
  });
  await page.locator("#json-input").fill("{}");
  await page.getByRole("button", { name: m.format, exact: true }).click();
  const pending = page.waitForEvent("download");
  await page.getByRole("button", { name: m.download, exact: true }).click();
  await pending;
  await page.getByRole("button", { name: m.clear, exact: true }).click();
  expect(await page.evaluate(() => window.revokedDownloads)).toEqual([await page.evaluate(() => window.lastDownloadUrl)]);
});
