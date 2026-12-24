import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
const messages = Object.fromEntries(["en", "ja"].map(locale => [locale, JSON.parse(readFileSync(new URL(`../../src/locales/${locale}.json`, import.meta.url), "utf8"))]));

async function changeLanguage(page, locale) {
  if (await page.locator("html").getAttribute("lang") === locale) return;
  if (page.viewportSize().width < 960) {
    await page.locator("#navigation-trigger").click();
    await page.locator("select").selectOption(locale);
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();
  } else {
    await page.locator(".locale-button").click();
  }
}

async function initialize(page, testInfo) {
  const { locale, theme } = testInfo.project.metadata;
  await page.addInitScript(({ locale, theme }) => {
    if (!localStorage.getItem("tools-locale")) localStorage.setItem("tools-locale", locale);
    if (!localStorage.getItem("tools-theme")) localStorage.setItem("tools-theme", theme);
  }, { locale, theme });
  await page.goto("/");
  return messages[locale];
}

test("shared header navigation and controls", async ({ page }, testInfo) => {
  const labels = await initialize(page, testInfo);
  const mobile = page.viewportSize().width < 960;
  const header = page.locator(".site-header");
  await expect(header).toHaveCSS("position", "sticky");
  expect((await header.boundingBox()).height).toBeGreaterThanOrEqual(mobile ? 72 : 80);
  const logo = page.locator(".header-inner .brand-mark");
  await expect(logo).toBeVisible();
  expect(await logo.evaluate(image => image.complete && image.naturalWidth > 0)).toBe(true);
  await expect(logo).toHaveAttribute("src", new RegExp("fuji-circuit-" + testInfo.project.metadata.theme));
  if (mobile) await page.locator("#navigation-trigger").click();
  const nav = page.locator(mobile ? ".mobile-links" : ".desktop-nav");
  const links = nav.locator(":scope > a, :scope > .tools-navigation .tools-activator > a");
  await expect(links).toHaveText(["work", "experience", "ai_workbench", "about", "tools", "blog", "contact"].map(id => labels.ui[id]));
  await expect(nav.locator('.tools-activator > a')).toHaveAttribute("aria-current", "page");
  for (const [id, suffix] of Object.entries({ work: "#project", experience: "#experience", ai_workbench: "#ai-workbench", about: "about", blog: "#blog", contact: "#contacts" })) {
    await expect(nav.getByRole("link", { name: labels.ui[id], exact: true })).toHaveAttribute("href", "https://ishmamabir.github.io/Portfolio/" + suffix);
  }
  const trigger = nav.getByRole("button", { name: labels.tools_menu.toggle });
  await trigger.press("ArrowDown");
  await expect(page.locator(".tools-shortcuts:visible a").first()).toBeFocused();
  await page.screenshot({ path: testInfo.outputPath("navigation.png") });
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(page.locator(".tools-shortcuts:visible")).toHaveCount(0);
  if (mobile) {
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("#navigation-trigger")).toBeFocused();
    await page.locator("#navigation-trigger").click();
    await trigger.click();
    await nav.locator(".tools-shortcuts a").first().click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
    await page.locator("#navigation-trigger").click();
    await page.setViewportSize({ width: 1024, height: 900 });
    await expect(page.getByRole("dialog")).toHaveCount(0);
  } else {
    await trigger.click();
    await page.locator(".directory .eyebrow").click({ position: { x: 2, y: 2 } });
    await expect(page.locator(".tools-shortcuts:visible")).toHaveCount(0);
  }
});

test("shared header touch disclosure", async ({ page }, testInfo) => {
  const labels = await initialize(page, testInfo);
  const trigger = page.locator(".desktop-nav").getByRole("button", { name: labels.tools_menu.toggle });
  await trigger.tap();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await page.locator(".directory .eyebrow").tap({ position: { x: 2, y: 2 } });
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
});

test("shared page normal motion anchor focus", async ({ page }, testInfo) => {
  const labels = await initialize(page, testInfo);
  await page.goto("/#case-converter");
  await expect(page.locator("#case-converter")).toBeFocused();
  await page.locator(".footer-links").getByRole("link", { name: labels.ui.back_to_top }).click();
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await expect.poll(async () => (await page.getByRole("heading", { level: 1 }).boundingBox()).y).toBeGreaterThanOrEqual(80);
});

test("shared footer CV and route-local top navigation", async ({ page }, testInfo) => {
  const requests = [];
  page.on("request", request => { if (/\.pdf(?:[?#]|$)/.test(request.url())) requests.push(request.url()); });
  const labels = await initialize(page, testInfo);
  const footer = page.locator(".footer-links");
  await expect(footer.getByRole("link", { name: labels.contact.email })).toHaveAttribute("href", "mailto:ishmam.cse@gmail.com");
  for (const [name, href] of [["GitHub", "https://github.com/IshmamAbir"], ["LinkedIn", "https://www.linkedin.com/in/ishmam-abir/"]]) {
    const link = footer.getByRole("link", { name, exact: true });
    await expect(link).toHaveAttribute("href", href);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  }
  expect(requests).toEqual([]);
  const cv = footer.getByRole("button", { name: labels.ui.view_cv });
  await cv.click();
  const dialog = page.getByRole("dialog", { name: labels.ui.cv, exact: true });
  await expect(dialog).toBeVisible();
  const fallback = dialog.locator(".pdf-fallback a");
  await expect(fallback).toBeVisible();
  const response = await page.request.get(await fallback.getAttribute("href"));
  expect(response.ok()).toBe(true);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  await page.screenshot({ path: testInfo.outputPath("cv.png") });
  if (page.viewportSize().width < 600) await expect(page.locator(".v-dialog--fullscreen")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(cv).toBeFocused();
  await cv.click();
  await dialog.getByRole("button", { name: labels.ui.close, exact: true }).click();
  await expect(cv).toBeFocused();
  await page.goto("/missing-tools-check?keep=1");
  await footer.getByRole("link", { name: labels.ui.back_to_top }).click();
  await expect(page).toHaveURL(/\/missing-tools-check\?keep=1#main-content$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  expect((await page.getByRole("heading", { level: 1 }).boundingBox()).y).toBeGreaterThanOrEqual((await page.locator(".site-header").boundingBox()).height);
  await page.goto("/");
  await footer.getByRole("link", { name: labels.ui.back_to_top }).click();
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
});

test("shared page framing and missing-page treatment", async ({ page }, testInfo) => {
  const labels = await initialize(page, testInfo);
  const width = page.viewportSize().width;
  const container = await page.locator("main .site-container").boundingBox();
  expect(container.width).toBeCloseTo(width < 600 ? width - 40 : Math.min(1120, width - 64), 0);
  const columns = await page.locator(".tool-grid").evaluate(el => getComputedStyle(el).gridTemplateColumns.split(" ").length);
  expect(columns).toBe(width < 600 ? 1 : width < 1280 ? 2 : 3);
  await expect(page.locator("article a")).toHaveCount(2);
  await expect(page.locator("article a").first()).toHaveAttribute("href", "/json-formatter/");
  await expect(page.locator("article a").last()).toHaveAttribute("href", "/case-converter/");
  await expect(page.getByText(labels.status["coming-soon"], { exact: true })).toHaveCount(0);
  await page.locator(".header-inner .wordmark").focus();
  await page.keyboard.press("Shift+Tab");
  await expect(page.locator(".skip-link")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await page.goto("/missing-tools-check");
  await expect(page.getByText("404", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: labels.missing.back })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
});

test("directory, preferences, anchors, and real missing-page shell", async ({ page }, testInfo) => {
  const { locale, theme } = testInfo.project.metadata;
  const labels = messages[locale];
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.addInitScript(({ locale, theme }) => { if (!localStorage.getItem("tools-locale")) localStorage.setItem("tools-locale", locale); if (!localStorage.getItem("tools-theme")) localStorage.setItem("tools-theme", theme); }, { locale, theme });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(labels.directory.title);
  await expect(page.locator("html")).toHaveAttribute("lang", locale);
  await expect(page.locator(".v-application")).toHaveClass(new RegExp("v-theme--" + theme));
  await expect(page.locator("article")).toHaveCount(2);
  await expect(page.locator("article svg path")).toHaveCount(2);
  await expect(page.locator("article a")).toHaveCount(2);
  await expect(page.locator("article a").first()).toHaveAttribute("href", "/json-formatter/");
  await expect(page.locator("article a").last()).toHaveAttribute("href", "/case-converter/");
  await page.screenshot({ path: testInfo.outputPath("directory.png"), fullPage: true });
  await expect(page.getByText(labels.status["coming-soon"], { exact: true })).toHaveCount(0);
  await page.goto("/?direct#case-converter");
  await expect(page.locator("#case-converter")).toBeFocused();
  const other = locale === "en" ? "ja" : "en";
  await changeLanguage(page, other);
  await page.getByRole("button", { name: theme === "light" ? messages[other].ui.dark_mode : messages[other].ui.light_mode, exact: true }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", other);
  await expect(page.locator(".v-application")).toHaveClass(new RegExp("v-theme--" + (theme === "light" ? "dark" : "light")));
  await page.goto("/missing-tools-check");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(messages[other].missing.title);
  await page.getByRole("link", { name: messages[other].missing.back }).click();
  await expect(page.locator("article")).toHaveCount(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  expect(errors).toEqual([]);
});

test("blocked storage allows changing language and theme", async ({ page }) => {
  await page.addInitScript(() => { Object.defineProperty(window, "localStorage", { get() { throw new Error("blocked"); } }); });
  await page.goto("/");
  await changeLanguage(page, "ja");
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  await page.getByRole("button", { name: messages.ja.ui.dark_mode, exact: true }).click();
  await expect(page.locator(".v-application")).toHaveClass(/v-theme--dark/);
});
