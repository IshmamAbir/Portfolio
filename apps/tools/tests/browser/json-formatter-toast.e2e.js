import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";

const messages = Object.fromEntries(["en", "ja"].map(locale => [locale, JSON.parse(readFileSync(new URL(`../../src/locales/${locale}.json`, import.meta.url), "utf8"))]));

async function initialize(page, info) {
  await page.addInitScript(({ locale, theme }) => {
    localStorage.setItem("tools-locale", locale);
    localStorage.setItem("tools-theme", theme);
    // Controlled clipboard success; native workers and formatter UI remain real.
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async () => {} } });
  }, info.project.metadata);
  await page.goto("/json-formatter/");
  const m = messages[info.project.metadata.locale].json_formatter;
  return { m, action: key => page.getByRole("button", { name: m[key], exact: true }), input: page.locator("#json-input"), toast: page.locator(".tool-toast .v-snackbar__wrapper") };
}

test("shared toast reports minify, mocked copy, validation and errors without taking focus", async ({ page }, info) => {
  const { m, action, input, toast } = await initialize(page, info);
  await expect(toast).not.toBeVisible();
  await input.fill('{ "a": 1 }');
  for (const [key, code] of [["minify", "MINIFIED"], ["copy", "COPIED"], ["validate", "VALID"]]) {
    await action(key).focus();
    await page.keyboard.press("Enter");
    await expect(toast).toBeVisible();
    await expect(toast).toHaveText(m.messages[code]);
    // Worker actions already disable their trigger while pending; Copy stays enabled.
    if (key === "copy") await expect(action(key)).toBeFocused();
    expect(await page.evaluate(() => Boolean(document.activeElement.closest(".tool-toast")))).toBe(false);
    await expect(page.getByRole("status")).toHaveText(m.messages[code]);
    await expect(page.getByRole("status")).toHaveCount(1);
    await expect(toast).toHaveAttribute("aria-hidden", "true");
  }
  const box = await toast.boundingBox();
  expect(box.x).toBeGreaterThanOrEqual(8);
  expect(box.y).toBeGreaterThanOrEqual(8);
  expect(box.y).toBeLessThan(40);
  expect(page.viewportSize().width - box.x - box.width).toBeGreaterThanOrEqual(8);
  expect(page.viewportSize().width - box.x - box.width).toBeLessThan(40);
  await input.fill("[1,]");
  for (const key of ["format", "minify", "validate"]) {
    await action(key).click();
    await expect(toast).toHaveText(m.messages.INVALID_JSON);
    await expect(page.getByRole("alert")).toHaveText(m.messages.INVALID_JSON);
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator(".tool-toast--error")).toBeVisible();
  }
  await action("clear").click();
  await action("validate").click();
  await expect(toast).toHaveText(m.messages.EMPTY_INPUT);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  await page.screenshot({ path: info.outputPath("toast-error.png"), fullPage: true, animations: "disabled" });
});

test("shared toast closes after three seconds and repeated mocked copy restarts dismissal", async ({ page }, info) => {
  const { m, action, input, toast } = await initialize(page, info);
  await page.clock.install();
  await input.fill("null");
  await action("format").click();
  await expect(page.locator("#json-output")).toHaveValue("null");
  await expect(toast).not.toBeVisible();
  await action("copy").click();
  await expect(toast).toHaveText(m.messages.COPIED);
  await page.clock.fastForward(2000);
  await expect(toast).toBeVisible();
  await action("copy").click();
  await page.clock.fastForward(1500);
  await expect(toast).toBeVisible();
  await page.clock.fastForward(1000);
  await expect(toast).toBeVisible();
  await page.clock.fastForward(600);
  await expect(toast).not.toBeVisible();
  await expect(page.getByRole("status")).toHaveText(m.messages.COPIED);
  await action("validate").click();
  await expect(toast).toHaveText(m.messages.VALID);
  await page.clock.fastForward(3100);
  await expect(toast).not.toBeVisible();
  await expect(input).toHaveClass("input-valid");
  await input.fill("{");
  await action("validate").click();
  await expect(toast).toHaveText(m.messages.INVALID_JSON);
  await page.clock.fastForward(3100);
  await expect(toast).not.toBeVisible();
  await expect(page.getByRole("alert")).toHaveText(m.messages.INVALID_JSON);
  await expect(input).toHaveAttribute("aria-invalid", "true");
});

test("shared toast clears stale feedback and ignores delayed mocked clipboard completion", async ({ page }, info) => {
  const { m, action, input, toast } = await initialize(page, info);
  for (const mutation of ["edit", "clear", "sample", "indent", "navigation"]) {
    await input.fill("{}");
    await action("minify").click();
    await expect(toast).toHaveText(m.messages.MINIFIED);
    if (mutation === "edit") await input.fill("null");
    if (mutation === "clear" || mutation === "sample") await action(mutation).click();
    if (mutation === "indent") await page.locator("#json-indent").selectOption("4");
    if (mutation === "navigation") await page.getByRole("link", { name: m.back, exact: true }).click();
    await expect(toast).not.toBeVisible();
  }
  await page.goto("/json-formatter/");
  await input.fill("{}");
  await action("minify").click();
  await expect(toast).toHaveText(m.messages.MINIFIED);
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: () => Promise.reject(new Error("controlled clipboard failure")) } }));
  await action("copy").click();
  await expect(toast).toHaveText(m.messages.COPY_FAILED);
  await expect(page.locator(".tool-toast .v-snackbar__wrapper")).toHaveCount(1);
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: () => new Promise(resolve => { window.finishToastCopy = resolve; }) } }));
  await action("copy").click();
  await action("clear").click();
  await page.evaluate(() => window.finishToastCopy());
  await expect(toast).not.toBeVisible();
  await expect(page.getByRole("status")).toHaveText("");
});
