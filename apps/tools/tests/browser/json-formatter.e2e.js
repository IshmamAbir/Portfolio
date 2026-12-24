import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
const messages = Object.fromEntries(["en", "ja"].map(locale => [locale, JSON.parse(readFileSync(new URL(`../../src/locales/${locale}.json`, import.meta.url), "utf8"))]));
async function initialize(page, info) {
  await page.addInitScript(({ locale, theme }) => {
    localStorage.setItem("tools-locale", locale);
    localStorage.setItem("tools-theme", theme);
  }, info.project.metadata);
  await page.goto("/json-formatter/");
  return messages[info.project.metadata.locale].json_formatter;
}

test("formatter explicit actions, invalidation, keyboard and layout", async ({ page }, info) => {
  const m = await initialize(page, info);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(m.title);
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await expect(page).toHaveTitle(m.page_title);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", m.description);
  const input = page.locator("#json-input"), output = page.locator("#json-output");
  const action = key => page.getByRole("button", { name: m[key], exact: true });
  await expect(action("copy")).toBeDisabled();
  await expect(action("download")).toBeDisabled();
  await action("format").click();
  await expect(page.getByRole("alert")).toHaveText(m.messages.EMPTY_INPUT);
  await expect(input).toHaveAttribute("aria-invalid", "true");
  await input.fill('{"a":1,"a":9007199254740993}');
  await input.press("Tab");
  await expect(output).toBeFocused();
  await action("format").click();
  await expect(output).toHaveValue('{\n  "a": 1,\n  "a": 9007199254740993\n}');
  await page.locator("#json-indent").selectOption("tab");
  await expect(output).toHaveValue("");
  await action("minify").click();
  await expect(output).toHaveValue('{"a":1,"a":9007199254740993}');
  await action("validate").click();
  await expect(output).toHaveValue("");
  await expect(page.locator(".formatter-status")).toHaveText(m.messages.VALID);
  await expect(input).toHaveClass("input-valid");
  await expect(input).toHaveCSS("border-top-color", await input.evaluate(el => `rgb(${getComputedStyle(el).getPropertyValue("--v-theme-success").trim().split(/\s*,\s*/).join(", ")})`));
  await input.fill("[1,]");
  await expect(input).not.toHaveClass(/input-valid|input-invalid/);
  for (const mode of ["format", "minify", "validate"]) {
    await action(mode).click();
    await expect(page.getByRole("alert")).toHaveText(m.messages.INVALID_JSON);
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(input).toHaveCSS("border-top-color", await input.evaluate(el => `rgb(${getComputedStyle(el).getPropertyValue("--v-theme-error").trim().split(/\s*,\s*/).join(", ")})`));
  }
  await action("sample").click();
  await expect(output).toHaveValue("");
  await action("format").click();
  await expect(action("copy")).toBeEnabled();
  await action("clear").click();
  await expect(input).toBeFocused();
  await expect(input).toHaveValue("");
  await expect(input).not.toHaveClass(/input-valid|input-invalid/);
  await expect(input).not.toHaveAttribute("aria-invalid");
  await expect(page.locator("#json-indent")).toHaveValue("2");
  await input.fill('""');
  await action("format").click();
  await expect(output).toHaveValue('""');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  const columns = await page.locator(".formatter-editors").evaluate(el => getComputedStyle(el).gridTemplateColumns.split(" ").length);
  expect(columns).toBe(page.viewportSize().width >= 960 ? 2 : 1);
  await input.focus();
  await page.mouse.move(0, 0);
  await expect(page.locator(".v-ripple__animation")).toHaveCount(0);
  await page.screenshot({ path: info.outputPath("formatter.png"), fullPage: true, animations: "disabled" });
});

test("formatter copy success, download URL cleanup and route-local shell", async ({ page }, info) => {
  const m = await initialize(page, info);
  await page.evaluate(() => {
    window.copiedText = null;
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async text => { window.copiedText = text; } } });
    window.revokedUrls = [];
    const revoke = URL.revokeObjectURL.bind(URL);
    URL.revokeObjectURL = url => { window.revokedUrls.push(url); revoke(url); };
  });
  await page.locator("#json-input").fill("null");
  await page.getByRole("button", { name: m.format, exact: true }).click();
  await page.getByRole("button", { name: m.copy, exact: true }).click();
  await expect(page.getByRole("status")).toHaveText(m.messages.COPIED);
  expect(await page.evaluate(() => window.copiedText)).toBe("null");
  const pending = page.waitForEvent("download");
  await page.getByRole("button", { name: m.download, exact: true }).click();
  await pending;
  await expect.poll(() => page.evaluate(() => window.revokedUrls.length)).toBe(1);
  const second = page.waitForEvent("download");
  await page.getByRole("button", { name: m.download, exact: true }).click();
  await second;
  await page.getByRole("link", { name: m.back, exact: true }).click();
  await expect.poll(() => page.evaluate(() => window.revokedUrls.length)).toBe(2);
  await page.goto("/json-formatter/");
  const labels = messages[info.project.metadata.locale];
  const cv = page.locator(".footer-links").getByRole("button", { name: labels.ui.view_cv });
  await cv.click();
  const dialog = page.getByRole("dialog", { name: labels.ui.cv, exact: true });
  await expect(dialog.locator(".pdf-fallback a")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(cv).toBeFocused();
  await page.locator(".footer-links").getByRole("link", { name: labels.ui.back_to_top }).click();
  await expect(page).toHaveURL(/\/json-formatter\/#main-content$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
});

test("formatter local files, strict decoding and exact downloads", async ({ page }, info) => {
  const m = await initialize(page, info);
  const input = page.locator("#json-input"), output = page.locator("#json-output");
  const action = key => page.getByRole("button", { name: m[key], exact: true });
  const source = String.raw`{"日本語":"😀\u65e5","a":1,"a":9007199254740993,"v":1e+03,"z":-0}`;
  const load = buffer => page.locator('input[type="file"]').setInputFiles({ name: "synthetic.json", mimeType: "application/json", buffer });
  for (const mode of ["format", "minify"]) {
    await load(Buffer.from(source));
    await expect(input).toHaveValue(source);
    await expect(output).toHaveValue("");
    await action(mode).click();
    await expect(output).not.toHaveValue("");
    const expected = await output.inputValue();
    const pending = page.waitForEvent("download");
    await action("download").click();
    const download = await pending;
    expect(download.suggestedFilename()).toBe(mode === "format" ? "formatted.json" : "minified.json");
    expect(readFileSync(await download.path()).equals(Buffer.from(expected, "utf8"))).toBe(true);
    // Failed reads preserve both the prior source and its successful result.
    for (const [buffer, code] of [[Buffer.from([0xc3, 0x28]), "INVALID_UTF8"], [Buffer.alloc(1048577, 32), "FILE_TOO_LARGE"]]) {
      await load(buffer);
      await expect(page.getByRole("alert")).toHaveText(m.messages[code]);
      await expect(input).toHaveValue(source);
      await expect(output).toHaveValue(expected);
      await expect(action("download")).toBeEnabled();
    }
  }
  await load(Buffer.from("\ufeff{}"));
  await expect(input).toHaveValue("\ufeff{}");
  await action("validate").click();
  await expect(page.getByRole("alert")).toHaveText(m.messages.INVALID_JSON);
  await load(Buffer.from("not JSON"));
  await expect(input).toHaveValue("not JSON");
  await action("validate").click();
  await expect(page.getByRole("alert")).toHaveText(m.messages.INVALID_JSON);
});

test("formatter mocked file and clipboard completions cannot replace newer state", async ({ page }, info) => {
  const m = await initialize(page, info);
  const input = page.locator("#json-input"), output = page.locator("#json-output");
  const action = key => page.getByRole("button", { name: m[key], exact: true });
  await page.evaluate(() => {
    window.pendingReads = [];
    File.prototype.arrayBuffer = function () { return new Promise((resolve, reject) => window.pendingReads.push({ resolve, reject })); };
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: () => Promise.reject(new Error("mock rejection")) } });
  });
  await input.fill("{}");
  await action("format").click();
  await action("copy").click();
  await expect(page.getByRole("alert")).toHaveText(m.messages.COPY_FAILED);
  await expect(output).toHaveValue("{}");
  const load = () => page.locator('input[type="file"]').setInputFiles({ name: "delayed.json", mimeType: "application/json", buffer: Buffer.from("{}") });
  await load();
  await page.getByRole("button", { name: m.copy, exact: true }).click();
  await page.evaluate(() => window.pendingReads.shift().resolve(new TextEncoder().encode("true").buffer));
  await expect(input).toHaveValue("true");
  await input.fill("{}");
  await action("format").click();
  await expect(output).toHaveValue("{}");
  await load();
  await page.evaluate(() => window.pendingReads.shift().reject(new Error("mock read failure")));
  await expect(page.getByRole("alert")).toHaveText(m.messages.FILE_READ_FAILED);
  await expect(input).toHaveValue("{}");
  await expect(output).toHaveValue("{}");
  for (const mutation of ["clear", "edit", "indent", "sample", "later-file", "navigation"]) {
    await load();
    if (mutation === "clear") await action("clear").click();
    if (mutation === "edit") await input.fill("false");
    if (mutation === "indent") await page.locator("#json-indent").selectOption("4");
    if (mutation === "sample") await action("sample").click();
    if (mutation === "later-file") {
      await load();
      await page.evaluate(() => window.pendingReads.pop().resolve(new TextEncoder().encode("true").buffer));
      await expect(input).toHaveValue("true");
    }
    if (mutation === "navigation") await page.getByRole("link", { name: m.back, exact: true }).click();
    const expected = mutation === "navigation" ? "" : await input.inputValue();
    await page.evaluate(() => window.pendingReads.shift().resolve(new TextEncoder().encode('"stale"').buffer));
    if (mutation === "navigation") { await page.goto("/json-formatter"); await expect(input).toHaveValue(""); }
    else await expect(input).toHaveValue(expected);
  }
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: () => new Promise(resolve => { window.finishCopy = resolve; }) } }));
  for (const mutation of ["clear", "edit"]) {
    await input.fill("{}");
    await action("format").click();
    await action("copy").click();
    if (mutation === "clear") await action("clear").click();
    else await input.fill("null");
    await page.evaluate(() => window.finishCopy());
    await expect(page.locator(".formatter-status")).toHaveText("");
    await expect(output).toHaveValue("");
  }
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined }));
  await input.fill("{}");
  await action("format").click();
  await action("copy").click();
  await expect(page.getByRole("alert")).toHaveText(m.messages.COPY_FAILED);
});

test("formatter privacy, safe text, preferences and route reset", async ({ page }, info) => {
  const m = await initialize(page, info);
  const requests = [];
  page.on("request", request => requests.push(request));
  const marker = "synthetic-local-json-72819";
  const payload = `{"marker":"${marker}","html":"<img src='https://example.invalid/${marker}'>","__proto__":{"polluted":true}}`;
  await page.locator("#json-input").fill(payload);
  await page.getByRole("button", { name: m.format, exact: true }).click();
  await expect(page.locator("#json-output")).toHaveValue(new RegExp(marker));
  expect(await page.locator("main img").count()).toBe(0);
  expect(await page.evaluate(() => ({}).polluted)).toBeUndefined();
  const before = await page.locator("#json-output").inputValue();
  if (page.viewportSize().width < 960) {
    await page.locator("#navigation-trigger").click();
    await page.locator(".locale-select-control").selectOption(info.project.metadata.locale === "en" ? "ja" : "en");
    await page.keyboard.press("Escape");
  } else await page.locator(".locale-button").click();
  const other = messages[info.project.metadata.locale === "en" ? "ja" : "en"].json_formatter;
  await expect(page).toHaveTitle(other.page_title);
  await expect(page.locator("#json-input")).toHaveValue(payload);
  await expect(page.locator("#json-output")).toHaveValue(before);
  if (page.viewportSize().width < 960) await page.locator("#navigation-trigger").click();
  const themeControls = page.viewportSize().width < 960 ? page.getByRole("dialog") : page.locator(".site-header");
  await themeControls.getByRole("button", { name: messages[info.project.metadata.locale === "en" ? "ja" : "en"].ui[info.project.metadata.theme === "dark" ? "light_mode" : "dark_mode"], exact: true }).click();
  if (page.viewportSize().width < 960) await page.keyboard.press("Escape");
  await expect(page.locator("#json-input")).toHaveValue(payload);
  await expect(page.locator("#json-output")).toHaveValue(before);
  const state = await page.evaluate(async () => ({ local: JSON.stringify(localStorage), session: JSON.stringify(sessionStorage), databases: await indexedDB.databases(), caches: await caches.keys() }));
  expect(JSON.stringify(state)).not.toContain(marker);
  expect(state.databases).toEqual([]);
  expect(state.caches).toEqual([]);
  await page.reload();
  await expect(page.locator("#json-input")).toHaveValue("");
  await page.goto("/");
  await page.goBack();
  await expect(page.locator("#json-input")).toHaveValue("");
  for (const request of requests) {
    expect(request.url()).not.toContain(marker);
    expect(request.postData() || "").not.toContain(marker);
    expect(JSON.stringify(await request.allHeaders())).not.toContain(marker);
    expect(new URL(request.url()).hostname).toBe("127.0.0.1");
  }
});

test("formatter clears populated state on full-document departure and pagehide", async ({ page }, info) => {
  const m = await initialize(page, info);
  const input = page.locator("#json-input"), output = page.locator("#json-output");
  await input.fill('"private synthetic text"');
  await page.getByRole("button", { name: m.format, exact: true }).click();
  await page.goto("/");
  await page.goBack();
  await expect(input).toHaveValue("");
  await expect(output).toHaveValue("");
  await input.fill("true");
  await page.getByRole("button", { name: m.format, exact: true }).click();
  // Controlled persisted-page lifecycle, independent of browser BFCache eligibility.
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent("pagehide", { persisted: true })));
  await expect(input).toHaveValue("");
  await expect(output).toHaveValue("");
});

test("formatter bounds automatic counting for oversized pasted input", async ({ page }, info) => {
  const m = await initialize(page, info);
  await page.evaluate(() => {
    window.maxEncodedLength = 0;
    const encode = TextEncoder.prototype.encode;
    TextEncoder.prototype.encode = function (text) { window.maxEncodedLength = Math.max(window.maxEncodedLength, text.length); return encode.call(this, text); };
    const input = document.querySelector("#json-input");
    input.value = "a".repeat(2097152);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  expect(await page.evaluate(() => window.maxEncodedLength)).toBeLessThanOrEqual(1048576);
  await expect(page.locator(".byte-count").first()).toHaveText(m.over_limit);
  await page.getByRole("button", { name: m.format, exact: true }).click();
  await expect(page.getByRole("alert")).toHaveText(m.messages.INPUT_TOO_LARGE);
});
