const { test, expect } = require("@playwright/test");
const messages = { en: require("../../src/locales/en.json"), ja: require("../../src/locales/ja.json") };
const errors = new WeakMap();
const toolsHeader = process.env.TOOLS_HEADER_TESTS === "1";
const portfolioOrigin = `http://127.0.0.1:${process.env.PORTFOLIO_TEST_PORT || '4173'}`;
const toolsOrigin = `http://127.0.0.1:${process.env.TOOLS_TEST_PORT || '4174'}`;
const articles = [{ id: 101, title: "Controlled article", url: "https://dev.to/fixture/article", published_at: "2026-12-01T00:00:00Z", reading_time_minutes: 3, public_reactions_count: 12 }];

test.beforeEach(async ({ page, context }, testInfo) => {
  const { locale, theme } = testInfo.project.metadata;
  errors.set(page, []);
  page.on("pageerror", error => errors.get(page).push(error.message));
  page.on("response", response => {
    const url = new URL(response.url());
    if (url.origin === portfolioOrigin && response.status() >= 400 && url.pathname !== "/Portfolio/missing-agent-check") errors.get(page).push("First-party HTTP " + response.status() + ": " + url.pathname);
  });
  await context.addInitScript(({ locale, theme, blockStorage }) => {
    if (!localStorage.getItem("portfolio-locale")) localStorage.setItem("portfolio-locale", locale);
    if (!localStorage.getItem("portfolio-theme")) localStorage.setItem("portfolio-theme", theme);
    if (blockStorage) Object.defineProperty(window, "localStorage", {
      configurable: true,
      get() { throw new Error("Storage is blocked"); },
    });
  }, { locale, theme, blockStorage: testInfo.title === "profile tabs work with blocked storage" });
  await context.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.origin === portfolioOrigin || (toolsHeader && url.origin === toolsOrigin)) return route.continue();
    if (url.origin === "https://api.github.com") return route.fulfill({ json: { stargazers_count: 12 } });
    if (url.origin === "https://dev.to" && url.pathname === "/api/articles") return route.fulfill({ json: articles });
    errors.get(page).push("Unexpected external request: " + url.origin);
    return route.abort();
  });
});

test("tools navigation stays hidden until the destination is configured", async ({ page }) => {
  test.skip(toolsHeader, "configured-origin suite checks visible navigation");
  await page.goto("./");
  await expect(page.locator(".tools-navigation")).toHaveCount(0);
});

test("tools navigation supports hover, disclosure, keyboard and destination anchors", async ({ page }, testInfo) => {
  test.skip(!toolsHeader, "requires the separate configured-origin build");
  const labels = messages[testInfo.project.metadata.locale];
  await page.goto("./");
  const mobile = testInfo.project.use.viewport.width === 360;
  if (mobile) await page.getByRole("button", { name: labels.ui.open_menu, exact: true }).click();
  const group = page.locator(mobile ? ".mobile-links .tools-navigation" : ".desktop-nav .tools-navigation");
  const trigger = group.getByRole("button", { name: labels.tools_menu.toggle, exact: true });
  await expect(group.locator("a").first()).toHaveAttribute("href", toolsOrigin + "/");
  if (!mobile && !testInfo.project.use.hasTouch) {
    await group.hover();
    await expect(page.locator(".tools-shortcuts:visible")).toBeVisible();
    await page.locator(".tools-shortcuts:visible a").first().hover();
    await page.waitForTimeout(250);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await page.locator("#hero-heading").hover();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await group.hover();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    await trigger.press("ArrowDown");
    await expect(page.locator(".tools-shortcuts:visible a").first()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
  }
  const before = page.url();
  if (testInfo.project.use.hasTouch) await trigger.tap();
  else await trigger.click();
  expect(page.url()).toBe(before);
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  const controls = await trigger.getAttribute("aria-controls");
  await expect(page.locator("#" + controls)).toBeVisible();
  const menu = page.locator(".tools-shortcuts:visible");
  await expect(menu.locator("a")).toHaveCount(3);
  await expect(menu.getByRole("link", { name: labels.tools_menu.all, exact: true })).toHaveAttribute("href", toolsOrigin + "/");
  const shortcut = menu.locator("a").first();
  await expect(shortcut).toHaveAttribute("href", toolsOrigin + "/json-formatter/");
  await shortcut.click();
  await expect(page).toHaveURL(toolsOrigin + "/json-formatter/");
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  // The second shared shortcut must also reach its implemented feature.
  await page.goBack();
  await expect(page).toHaveURL(new RegExp(portfolioOrigin.replaceAll(".", "\\.") + "/Portfolio/"));
  const caseGroup = page.locator(mobile ? ".mobile-links .tools-navigation" : ".desktop-nav .tools-navigation");
  if (mobile) await page.locator("#navigation-trigger").click();
  await caseGroup.getByRole("button", { name: labels.tools_menu.toggle, exact: true }).click();
  const caseShortcut = page.locator(".tools-shortcuts:visible a").nth(1);
  await expect(caseShortcut).toHaveAttribute("href", toolsOrigin + "/case-converter/");
  await caseShortcut.click();
  await expect(page).toHaveURL(toolsOrigin + "/case-converter/");
  await expect(page.locator("#case-input")).toBeVisible();
  await expect(page.locator(".tools-shortcuts:visible")).toHaveCount(0);
});

test.afterEach(async ({ page }) => {
  expect(errors.get(page)).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
});

async function openMenu(page, labels) {
  await page.getByRole("button", { name: labels.ui.open_menu, exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
}

test("profile tabs switch and persist across visits", async ({ page, context }) => {
  await page.goto("./");
  const go = page.getByRole("tab", { name: "portfolio.go", exact: true });
  const java = page.getByRole("tab", { name: "Portfolio.java", exact: true });
  await expect(go).toHaveAttribute("aria-selected", "true");
  expect(await page.evaluate(() => localStorage.getItem("portfolio-profile-language"))).toBeNull();
  await java.click();
  await expect(java).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel")).toHaveCount(1);
  await expect(page.getByRole("tabpanel")).toContainText("public class Portfolio");
  expect(await page.evaluate(() => localStorage.getItem("portfolio-profile-language"))).toBe("java");
  await page.reload();
  await expect(java).toHaveAttribute("aria-selected", "true");
  const reopened = await context.newPage();
  reopened.on("pageerror", error => errors.get(page).push(error.message));
  try {
    await reopened.goto("./");
    await expect(reopened.getByRole("tab", { name: "Portfolio.java", exact: true })).toHaveAttribute("aria-selected", "true");
    await expect(reopened.getByRole("tabpanel")).toContainText("public class Portfolio");
  } finally {
    await reopened.close();
  }
  await go.click();
  expect(await page.evaluate(() => localStorage.getItem("portfolio-profile-language"))).toBe("go");
  await page.reload();
  await expect(go).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel")).toContainText("var profile = map[string]any");
});

test("profile tabs support keyboard navigation", async ({ page }, testInfo) => {
  await page.goto("./");
  const tabs = page.getByRole("tablist", { name: messages[testInfo.project.metadata.locale].blueprint.profile_language });
  await expect(tabs).toBeVisible();
  const go = tabs.getByRole("tab", { name: "portfolio.go", exact: true });
  const java = tabs.getByRole("tab", { name: "Portfolio.java", exact: true });
  await go.focus();
  for (const [key, selected] of [["ArrowRight", java], ["Home", go], ["End", java], ["ArrowLeft", go]]) {
    await page.keyboard.press(key);
    await expect(selected).toBeFocused();
    await expect(selected).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toHaveCount(1);
    const panel = page.getByRole("tabpanel");
    expect(await selected.getAttribute("aria-controls")).toBe(await panel.getAttribute("id"));
    expect(await panel.getAttribute("aria-labelledby")).toBe(await selected.getAttribute("id"));
  }
  await page.keyboard.press("Tab");
  await expect(page.getByRole("tabpanel")).toBeFocused();
});

test("profile tabs work with blocked storage", async ({ page }) => {
  await page.goto("./");
  await expect(page.getByRole("tab", { name: "portfolio.go", exact: true })).toHaveAttribute("aria-selected", "true");
  await page.getByRole("tab", { name: "Portfolio.java", exact: true }).click();
  await expect(page.getByRole("tabpanel")).toContainText("public class Portfolio");
  await page.getByRole("tab", { name: "portfolio.go", exact: true }).click();
  await expect(page.getByRole("tabpanel")).toContainText("var profile = map[string]any");
});

test("profile tabs preserve content and layout", async ({ page }, testInfo) => {
  const { locale, theme } = testInfo.project.metadata;
  await page.goto("./");
  await page.evaluate(() => document.fonts.ready);
  const card = page.locator(".profile-panel");
  const initialHeight = (await card.boundingBox()).height;
  const name = await page.locator(".hero-name").innerText();
  for (const filename of ["Portfolio.java", "portfolio.go"]) {
    const tab = page.getByRole("tab", { name: filename, exact: true });
    await tab.click();
    const panel = page.getByRole("tabpanel");
    for (const text of [name, messages[locale].blueprint.japan, "Go", "Java", "Vue"]) {
      await expect(panel).toContainText(text);
    }
    expect(Math.abs((await card.boundingBox()).height - initialHeight)).toBeLessThanOrEqual(1);
    expect((await tab.boundingBox()).height).toBeGreaterThanOrEqual(44);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.locator(".v-application")).toHaveClass(new RegExp("v-theme--" + theme));
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  }
});

test("navigation, preference persistence, direct entries, and legacy anchors", async ({ page }, testInfo) => {
  const { locale, theme } = testInfo.project.metadata;
  const labels = messages[locale];
  await page.goto("./");
  await expect(page.locator("#hero-heading")).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", locale);
  await expect(page.locator(".v-application")).toHaveClass(new RegExp("v-theme--" + theme));
  const mobile = testInfo.project.use.viewport.width === 360;
  if (mobile) {
    await openMenu(page, labels);
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(page.locator("#navigation-trigger")).toBeFocused();
  }
  await page.getByRole("button", { name: theme === "light" ? labels.ui.dark_mode : labels.ui.light_mode, exact: true }).click();
  const otherLocale = locale === "en" ? "ja" : "en";
  if (mobile) {
    await openMenu(page, labels);
    await page.getByRole("combobox", { name: labels.header.language, exact: true }).selectOption(otherLocale);
    await page.getByRole("button", { name: messages[otherLocale].ui.close_menu, exact: true }).click();
    await expect(page.getByRole("dialog")).toBeHidden();
  } else {
    await page.locator(".locale-button").click();
    const dropdown = page.locator(".locale-dropdown");
    await dropdown.click();
    await page.keyboard.press("Escape");
    await expect(dropdown).toBeFocused();
    await expect(page.getByRole("menu")).toBeHidden();
  }
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", otherLocale);
  await expect(page.locator(".v-application")).toHaveClass(new RegExp("v-theme--" + (theme === "light" ? "dark" : "light")));
  if (mobile) await openMenu(page, messages[otherLocale]);
  await page.locator(mobile ? ".mobile-links" : ".desktop-nav").getByRole("link", { name: messages[otherLocale].ui.about, exact: true }).click();
  await expect(page).toHaveURL(/\/Portfolio\/about\/$/);
  await expect(page.locator("#about-title")).toBeVisible();
  await page.reload();
  await expect(page.locator("#about-title")).toBeVisible();
  const profile = page.getByRole("button", { name: messages[otherLocale].about_content.full_profile, exact: true });
  await profile.click();
  await expect(profile).toHaveAttribute("aria-expanded", "true");
  await page.goto("./#skills");
  await expect(page).toHaveURL(/\/Portfolio\/about\/#skills$/);
  await expect(page.locator("#skills")).toBeFocused();
  await page.goto("./missing-agent-check");
  await expect(page.getByRole("heading", { name: messages[otherLocale].not_found.title, exact: true })).toBeVisible();
});

test("keyboard dialogs, focus restoration, CV fallback, archive, and reduced motion", async ({ page }, testInfo) => {
  const labels = messages[testInfo.project.metadata.locale];
  await page.goto("./");
  for (const name of [labels.work.details, labels.career.details]) {
    const trigger = page.getByRole("button", { name: new RegExp("^" + name) }).first();
    await trigger.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("heading", { level: 2 })).toBeVisible();
    await dialog.getByRole("button", { name: labels.common.close, exact: true }).click();
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  }
  const archive = page.getByRole("button", { name: labels.work.show_all, exact: true });
  await archive.click();
  await expect(page.locator("#other-projects")).toBeVisible();
  await expect(page.getByRole("button", { name: labels.work.show_less, exact: true })).toHaveAttribute("aria-expanded", "true");
  const trigger = page.locator(".hero-actions").getByRole("button", { name: labels.ui.view_cv, exact: true });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const cv = page.getByRole("dialog");
  await expect(cv.locator("iframe")).toBeVisible();
  const link = cv.getByRole("link", { name: labels.ui.open_pdf, exact: true }).first();
  await expect(link).toHaveAttribute("href", "/Portfolio/files/cv/ishmam_cv.pdf");
  const pdf = await page.request.get(await link.getAttribute("href"));
  expect(pdf.status()).toBe(200);
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
  expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
  await cv.getByRole("button", { name: labels.ui.close, exact: true }).click();
  await expect(cv).toBeHidden();
  await expect(trigger).toBeFocused();
  await page.locator(".diagram-node").first().scrollIntoViewIfNeeded();
  expect(await page.locator(".diagram-node").first().evaluate(element => getComputedStyle(element).animationName)).toBe("none");
});

test("mocked article loading, HTTP failure, keyboard retry, success, and empty state", async ({ page }, testInfo) => {
  const labels = messages[testInfo.project.metadata.locale];
  let reply;
  const pending = new Promise(resolve => { reply = resolve; });
  await page.route(url => url.origin === "https://dev.to" && url.pathname === "/api/articles", async route => {
    await pending;
    await route.fulfill({ status: 503, json: {} });
  });
  await page.goto("./#blog");
  await expect(page.getByText(labels.writing.loading, { exact: true })).toBeVisible();
  reply();
  await expect(page.getByText(labels.writing.error, { exact: true })).toBeVisible();
  await page.route(url => url.origin === "https://dev.to" && url.pathname === "/api/articles", route => route.fulfill({ json: articles }));
  await page.getByRole("button", { name: labels.writing.retry, exact: true }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Controlled article", exact: true })).toBeVisible();
  await page.route(url => url.origin === "https://dev.to" && url.pathname === "/api/articles", route => route.fulfill({ json: [] }));
  await page.reload();
  await expect(page.getByText(labels.writing.empty, { exact: true })).toBeVisible();
});

test("static entries and first-party assets resolve under the hosting base", async ({ page }) => {
  for (const pathname of ["./", "./about/", "./404.html"]) {
    const response = await page.request.get(pathname);
    expect(response.status()).toBe(200);
    const html = await response.text();
    expect(html).toContain("/Portfolio/branding/favicon.svg");
  }
  await page.goto("./about/");
  await expect(page.locator(".profile-portrait img")).toBeVisible();
  await expect.poll(() => page.locator(".profile-portrait img").evaluate(image => image.complete && image.naturalWidth > 0)).toBe(true);
});
