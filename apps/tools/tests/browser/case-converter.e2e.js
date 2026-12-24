import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
const dictionaries = Object.fromEntries(["en", "ja"].map(locale => [locale, JSON.parse(readFileSync(new URL(`../../src/locales/${locale}.json`, import.meta.url), "utf8"))]));
async function initialize(page, info) {
  await page.addInitScript(({ locale, theme }) => {
    localStorage.setItem("tools-locale", locale);
    localStorage.setItem("tools-theme", theme);
  }, info.project.metadata);
  await page.goto("/case-converter/");
  return dictionaries[info.project.metadata.locale].case_converter;
}

test("case converter explicit actions, defaults, invalidation and responsive layout", async ({ page }, info) => {
  const m = await initialize(page, info);
  await expect(page.locator("#case-input")).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(m.title);
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await expect(page).toHaveTitle(m.page_title);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", m.description);
  const input = page.locator("#case-input"), output = page.locator("#case-output");
  const action = key => page.getByRole("button", { name: m[key], exact: true });
  await expect(page.locator('input[name="case-mode"]')).toHaveCount(16);
  await expect(page.locator('input[value="lower"]')).toBeChecked();
  for (const group of ["writing", "fun", "developer"]) await expect(page.getByRole("heading", { name: m.groups[group], exact: true })).toBeVisible();
  expect(await page.locator(".mode-options label").evaluateAll(labels => labels.every(label => label.getBoundingClientRect().height >= 44))).toBe(true);
  await expect(action("convert")).toBeDisabled();
  await expect(action("copy")).toBeDisabled();
  await action("sample").click();
  await expect(input).toBeFocused();
  await expect(input).toHaveValue("Hello world!\nXMLHttpRequest example");
  await expect(output).toHaveValue("");
  await action("convert").click();
  await expect(output).toHaveValue("hello world!\nxmlhttprequest example");
  await expect(action("convert")).toBeFocused();
  await expect(input).toHaveValue("Hello world!\nXMLHttpRequest example");
  page.once("dialog", async dialog => {
    expect(dialog.message()).toBe(m.sample_confirm);
    await dialog.dismiss();
  });
  await action("sample").click();
  await expect(input).toHaveValue("Hello world!\nXMLHttpRequest example");
  await expect(output).toHaveValue("hello world!\nxmlhttprequest example");
  await page.locator('input[value="camel"]').check();
  await expect(output).toHaveValue("");
  await input.fill("first line\n\nsecond line\n");
  await page.getByRole("checkbox", { name: m.per_line }).check();
  await action("convert").click();
  await expect(output).toHaveValue("firstLine\n\nsecondLine\n");
  await page.getByRole("checkbox", { name: m.per_line }).uncheck();
  await expect(output).toHaveValue("");
  await expect(action("download")).toBeDisabled();
  await action("convert").click();
  await expect(output).toHaveValue("firstLineSecondLine");
  await input.fill("changed");
  await expect(output).toHaveValue("");
  await action("clear").click();
  await expect(input).toBeFocused();
  await expect(input).toHaveValue("");
  await expect(page.locator('input[value="lower"]')).toBeChecked();
  await expect(page.getByRole("checkbox", { name: m.per_line })).not.toBeChecked();
  await input.fill("x".repeat(2000));
  await action("convert").click();
  await expect(output).toHaveValue("x".repeat(2000));
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  const columns = await page.locator(".case-editors").evaluate(el => getComputedStyle(el).gridTemplateColumns.split(" ").length);
  expect(columns).toBe(page.viewportSize().width >= 960 ? 2 : 1);
  await page.mouse.move(0, 0);
  await page.evaluate(() => window.scrollTo(0, 0));
  await input.evaluate(el => el.focus({ preventScroll: true }));
  await page.screenshot({ path: info.outputPath("case-converter.png"), fullPage: true, animations: "disabled" });
});

test("case converter all modes, shared radio keyboard semantics and empty results", async ({ page }, info) => {
  const m = await initialize(page, info);
  const input = page.locator("#case-input"), output = page.locator("#case-output");
  await input.fill("Hello world");
  for (const [mode, expected] of Object.entries({ upper: "HELLO WORLD", lower: "hello world", sentence: "Hello world", capitalized: "Hello World", title: "Hello World", alternating: "hElLo WoRlD", inverse: "hELLO WORLD", smallcaps: "ʜᴇʟʟᴏ ᴡᴏʀʟᴅ", camel: "helloWorld", pascal: "HelloWorld", snake: "hello_world", constant: "HELLO_WORLD", kebab: "hello-world", train: "Hello-World", dot: "hello.world" })) {
    await page.getByRole("radio", { name: m.modes[mode], exact: true }).check();
    await expect(page.locator('input[name="case-mode"]:checked')).toHaveCount(1);
    await page.getByRole("button", { name: m.convert, exact: true }).click();
    await expect(output).toHaveValue(expected);
    await expect(page.locator('label[for="case-output"]')).toContainText(m.modes[mode]);
  }
  await page.locator('input[value="title"]').focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator('input[value="alternating"]')).toBeChecked();
  await page.keyboard.press("Tab");
  await expect(page.locator("#case-per-line")).toBeFocused();
  await page.locator('input[value="camel"]').check();
  await input.fill("---___");
  await page.getByRole("button", { name: m.convert, exact: true }).click();
  await expect(page.getByRole("status")).toHaveText(m.messages.NO_TEXT);
  await expect(page.getByRole("button", { name: m.copy, exact: true })).toBeDisabled();
  await expect(output).toHaveValue("");
});

test("case converter Japanese IME and random result survive locale/theme/resize", async ({ page }, info) => {
  const m = await initialize(page, info);
  const input = page.locator("#case-input"), output = page.locator("#case-output");
  await input.dispatchEvent("compositionstart");
  await input.fill("A日本B💡C");
  await expect(page.getByRole("button", { name: m.convert, exact: true })).toBeDisabled();
  await input.dispatchEvent("compositionend");
  await page.locator('input[value="random"]').check();
  await page.getByRole("button", { name: m.convert, exact: true }).click();
  await expect(output).toHaveValue(/[aA]日本[bB]💡[cC]/);
  const original = await output.inputValue();
  const locale = info.project.metadata.locale, labels = dictionaries[locale];
  if (page.viewportSize().width < 960) {
    await page.getByRole("button", { name: labels.ui.open_menu, exact: true }).click();
    await page.locator(".locale-select-control").selectOption(locale === "en" ? "ja" : "en");
  } else await page.locator(".locale-button").click();
  const next = dictionaries[locale === "en" ? "ja" : "en"];
  const controls = page.viewportSize().width < 960 ? page.getByRole("dialog") : page.locator(".site-header");
  await controls.getByRole("button", { name: next.ui[info.project.metadata.theme === "dark" ? "light_mode" : "dark_mode"], exact: true }).click();
  if (page.viewportSize().width < 960) await page.keyboard.press("Escape");
  await page.setViewportSize({ width: 768, height: 900 });
  await expect(input).toHaveValue("A日本B💡C");
  await expect(output).toHaveValue(original);
  await page.getByRole("button", { name: next.case_converter.convert, exact: true }).click();
  await expect(output).toHaveValue(/[aA]日本[bB]💡[cC]/);
});

test("case converter complete UTF-8 copy/download, previews and mocked clipboard races", async ({ page }, info) => {
  const m = await initialize(page, info);
  const input = page.locator("#case-input"), output = page.locator("#case-output");
  const action = key => page.getByRole("button", { name: m[key], exact: true });
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async text => { window.copiedText = text; } } });
    window.revokedUrls = [];
    const revoke = URL.revokeObjectURL.bind(URL);
    URL.revokeObjectURL = url => { window.revokedUrls.push(url); revoke(url); };
  });
  const source = "É💡日本".repeat(4000);
  await input.fill(source);
  await action("convert").click();
  await expect(page.locator("#case-preview-note")).toHaveText(m.preview_notice);
  expect((await output.inputValue()).length).toBeLessThan(source.length);
  await action("copy").click();
  expect(await page.evaluate(() => window.copiedText)).toBe(source.toLowerCase());
  const pending = page.waitForEvent("download");
  await action("download").click();
  const download = await pending;
  expect(download.suggestedFilename()).toBe("case-converted.txt");
  expect(readFileSync(await download.path())).toEqual(Buffer.from(source.toLowerCase(), "utf8"));
  await expect.poll(() => page.evaluate(() => window.revokedUrls.length)).toBe(1);
  await page.evaluate(() => { navigator.clipboard.writeText = () => Promise.reject(Error("mock rejection")); });
  await action("copy").click();
  await expect(page.getByRole("alert")).toHaveText(m.messages.COPY_FAILED_PREVIEW);
  await expect(input).toHaveValue(source);
  for (const success of [true, false]) {
    await page.evaluate(() => { navigator.clipboard.writeText = () => new Promise((resolve, reject) => { window.finishCopy = ok => ok ? resolve() : reject(Error("mock rejection")); }); });
    await action("copy").click();
    await input.fill("newer");
    await page.evaluate(ok => window.finishCopy(ok), success);
    await expect(page.getByRole("status")).toBeEmpty();
    await expect(page.getByRole("alert")).toHaveCount(0);
    await expect(page.locator(".tool-toast")).toHaveCount(0);
    await action("convert").click();
    await expect(output).toHaveValue("newer");
  }
  await page.evaluate(() => { navigator.clipboard.writeText = () => Promise.reject(Error("mock rejection")); });
  await action("copy").click();
  await expect(page.getByRole("alert")).toHaveText(m.messages.COPY_FAILED);
  // A held clipboard completion cannot notify after route departure either.
  await page.evaluate(() => { navigator.clipboard.writeText = () => new Promise(resolve => { window.finishCopy = resolve; }); });
  await action("copy").click();
  await page.getByRole("link", { name: m.back, exact: true }).click();
  await page.evaluate(() => window.finishCopy());
  await expect(page.locator(".tool-toast")).toHaveCount(0);
});

test("case converter real worker response held by a mock cannot survive replacing actions", async ({ page }, info) => {
  const m = await initialize(page, info);
  await page.evaluate(() => {
    const NativeWorker = window.Worker;
    window.heldWorkers = [];
    window.Worker = class {
      constructor(...args) {
        this.worker = new NativeWorker(...args);
        this.worker.onmessage = event => { this.response = event.data; };
        window.heldWorkers.push(this);
      }
      postMessage(request) { this.worker.postMessage(request); }
      terminate() { this.terminated = true; this.worker.terminate(); }
      release() { this.onmessage?.({ data: this.response }); }
    };
  });
  const input = page.locator("#case-input"), output = page.locator("#case-output");
  for (const mutation of ["edit", "style", "option", "clear", "sample", "pagehide", "navigation"]) {
    await input.fill("Hello");
    await page.getByRole("button", { name: m.convert, exact: true }).click();
    await expect.poll(() => page.evaluate(() => !!window.heldWorkers.at(-1)?.response)).toBe(true);
    await expect(page.getByRole("button", { name: m.convert, exact: true })).toBeDisabled();
    if (mutation === "edit") await input.fill("newer");
    if (mutation === "style") await page.locator('input[value="camel"]').check();
    if (mutation === "option") await page.locator("#case-per-line").check();
    if (mutation === "sample") page.once("dialog", dialog => dialog.accept());
    if (["clear", "sample"].includes(mutation)) await page.getByRole("button", { name: m[mutation], exact: true }).click();
    if (mutation === "pagehide") await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent("pagehide", { persisted: true })));
    if (mutation === "navigation") {
      await page.getByRole("link", { name: m.back, exact: true }).click();
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(dictionaries[info.project.metadata.locale].directory.title);
    }
    await expect.poll(() => page.evaluate(() => window.heldWorkers.at(-1).terminated), { message: mutation }).toBe(true);
    await page.evaluate(() => window.heldWorkers.at(-1).release());
    if (mutation === "navigation") {
      await page.goBack();
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(m.title);
    }
    await expect(output).toHaveValue("");
    await expect(page.getByRole("button", { name: m.copy, exact: true })).toBeDisabled();
    await expect(page.getByRole("alert")).toHaveCount(0);
  }
});

test("case converter mocked worker errors and native asset failure recover with real processing", async ({ page }, info) => {
  const m = await initialize(page, info);
  const input = page.locator("#case-input"), output = page.locator("#case-output");
  await page.evaluate(() => { window.NativeWorker = window.Worker; });
  for (const kind of ["construction", "onerror", "onmessageerror"]) {
    await page.evaluate(kind => {
      window.Worker = class {
        constructor() { if (kind === "construction") throw Error("mock failure"); }
        postMessage() { this[kind]({ preventDefault() {} }); }
        terminate() {}
      };
    }, kind);
    await input.fill("Hello");
    await page.getByRole("button", { name: m.convert, exact: true }).click();
    await expect(page.getByRole("alert")).toHaveText(m.messages.PROCESSING_FAILED);
    await expect(input).toHaveValue("Hello");
    await expect(output).toHaveValue("");
    await page.getByRole("button", { name: m.clear, exact: true }).click();
    await expect(page.getByRole("alert")).toHaveCount(0);
    await page.evaluate(() => { window.Worker = window.NativeWorker; });
    await input.fill("Hello");
    await page.getByRole("button", { name: m.convert, exact: true }).click();
    await expect(output).toHaveValue("hello");
  }
  await page.route("**/*converter.worker*.js", route => route.abort("failed"));
  await page.getByRole("button", { name: m.convert, exact: true }).click();
  await expect(page.getByRole("alert")).toHaveText(m.messages.PROCESSING_FAILED);
  await page.unroute("**/*converter.worker*.js");
  await page.getByRole("button", { name: m.convert, exact: true }).click();
  await expect(output).toHaveValue("hello");
});

test("case converter exact caps, multibyte rejection and no partial expanded result", async ({ page }, info) => {
  test.setTimeout(60000);
  const m = await initialize(page, info);
  for (const [char, count, style, error] of [["é", 524288, "lower", null], ["日", 349526, "lower", "INPUT_TOO_LARGE"], ["a", 699051, "smallcaps", "OUTPUT_TOO_LARGE"]]) {
    await page.locator(`input[value="${style}"]`).check();
    await page.locator("#case-input").evaluate((el, { char, count }) => { el.value = char.repeat(count); el.dispatchEvent(new Event("input", { bubbles: true })); }, { char, count });
    await page.getByRole("button", { name: m.convert, exact: true }).click();
    if (error) {
      await expect(page.getByRole("alert")).toHaveText(m.messages[error]);
      await expect(page.locator("#case-output")).toHaveValue("");
      await expect(page.getByRole("button", { name: m.copy, exact: true })).toBeDisabled();
    } else {
      await expect(page.locator("#case-output")).toHaveValue("é".repeat(16384));
      await expect(page.locator("#case-preview-note")).toBeVisible();
    }
    expect(await page.locator("#case-input").evaluate(el => el.value.length)).toBe(count);
  }
});

test("case converter privacy, safe rendering, local direct routes/history/help/CV", async ({ page }, info) => {
  const m = await initialize(page, info);
  const requests = [];
  page.on("request", request => requests.push(request));
  const storage = () => page.evaluate(() => ({ local: { ...localStorage }, session: { ...sessionStorage } }));
  const before = await storage();
  const marker = 'SYNTHETIC-CASE-491372 <img src=x onerror="alert(1)"> 日本';
  await page.locator("#case-input").fill(marker);
  await page.getByRole("button", { name: m.convert, exact: true }).click();
  await expect(page.locator("#case-output")).toHaveValue(marker.toLowerCase());
  await expect(page.locator(".case-converter img")).toHaveCount(0);
  expect(await storage()).toEqual(before);
  expect(await page.evaluate(() => JSON.stringify(history.state))).not.toContain("SYNTHETIC-CASE");
  for (const request of requests) {
    expect(request.url()).not.toContain("SYNTHETIC-CASE");
    expect(request.postData() || "").not.toContain("SYNTHETIC-CASE");
    expect(JSON.stringify(await request.allHeaders())).not.toContain("SYNTHETIC-CASE");
    expect(new URL(request.url()).hostname).toBe("127.0.0.1");
  }
  await page.locator("summary").click();
  await expect(page.locator(".case-rules")).toHaveAttribute("open", "");
  const labels = dictionaries[info.project.metadata.locale];
  const cv = page.locator(".footer-links").getByRole("button", { name: labels.ui.view_cv });
  await cv.click();
  await expect(page.getByRole("dialog").locator(".pdf-fallback a")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(cv).toBeFocused();
  await page.reload();
  await expect(page.locator("#case-input")).toHaveValue("");
  await page.goto("/case-converter");
  await expect(page.locator("#case-input")).toBeVisible();
  await page.getByRole("link", { name: m.back, exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(labels.directory.title);
  await page.goBack();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(m.title);
  await expect(page.locator("#case-input")).toHaveValue("");
  await page.goForward();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(labels.directory.title);
  await page.goto("/synthetic-case-missing");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(labels.missing.title);
});

test("case converter directory and header choices reach the implemented route", async ({ page }, info) => {
  const m = await initialize(page, info), labels = dictionaries[info.project.metadata.locale];
  await page.goto("/");
  await page.locator('article a[href="/case-converter/"]').click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(m.title);
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await page.getByRole("link", { name: m.back, exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(labels.directory.title);
  const mobile = page.viewportSize().width < 960;
  if (mobile) await page.locator("#navigation-trigger").click();
  const nav = page.locator(mobile ? ".mobile-links" : ".desktop-nav");
  await nav.getByRole("button", { name: labels.tools_menu.toggle, exact: true }).click();
  await nav.locator('.tools-shortcuts a[href$="/case-converter/"]').click();
  await expect(page).toHaveURL(/\/case-converter\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(m.title);
  await expect(page.locator(".tools-shortcuts:visible")).toHaveCount(0);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
