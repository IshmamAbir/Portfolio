const { test, expect } = require("@playwright/test");
const messages = { en: require("../../src/locales/en.json"), ja: require("../../src/locales/ja.json") };
const portfolioOrigin = `http://127.0.0.1:${process.env.PORTFOLIO_TEST_PORT || "4173"}`;
const toolsOrigin = `http://127.0.0.1:${process.env.TOOLS_TEST_PORT || "4174"}`;

test("shared shell parity and cross-site navigation (mocked portfolio APIs)", async ({ context, page }, testInfo) => {
  test.skip(process.env.TOOLS_HEADER_TESTS !== "1", "requires isolated cross-site fixtures");
  const { locale, theme } = testInfo.project.metadata;
  const labels = messages[locale];
  const errors = [];
  await context.addInitScript(({ locale, theme }) => {
    for (const prefix of ["portfolio", "tools"]) {
      localStorage.setItem(prefix + "-locale", locale);
      localStorage.setItem(prefix + "-theme", theme);
    }
  }, { locale, theme });
  await context.route("**/*", route => {
    const url = new URL(route.request().url());
    if ([portfolioOrigin, toolsOrigin].includes(url.origin)) return route.continue();
    if (url.origin === "https://api.github.com") return route.fulfill({ json: { stargazers_count: 12 } });
    if (url.origin === "https://dev.to" && url.pathname === "/api/articles") return route.fulfill({ json: [] });
    errors.push("Unexpected external request: " + url.href);
    return route.abort();
  });
  const toolsPage = await context.newPage();
  for (const target of [page, toolsPage]) {
    target.on("pageerror", error => errors.push(error.message));
    target.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  }
  await page.goto(portfolioOrigin + "/Portfolio/");
  await toolsPage.goto(toolsOrigin);
  await expect(page.locator("#hero-heading")).toBeVisible();
  await expect(toolsPage.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator(".header-inner .wordmark")).toHaveAttribute("href", "/Portfolio/#home");
  await expect(toolsPage.locator(".header-inner .wordmark")).toHaveAttribute("href", portfolioOrigin + "/Portfolio/#home");
  async function shell(target) {
    return target.evaluate(async () => {
      await document.fonts.ready;
      const rect = selector => {
        const { x, y, width, height } = document.querySelector(selector).getBoundingClientRect();
        return { x, y, width, height };
      };
      const font = selector => {
        const style = getComputedStyle(document.querySelector(selector));
        return { family: style.fontFamily, size: style.fontSize, color: style.color };
      };
      return { header: rect(".site-header"), container: rect(".header-inner"), footer: rect(".footer-inner"), control: font(".locale-button"), footerFont: font(".footer-links a"), actions: [...document.querySelectorAll(".footer-links > *")].map(el => el.textContent.trim()) };
    });
  }
  const reference = await shell(page);
  const actual = await shell(toolsPage);
  for (const group of ["header", "container"]) for (const key of ["x", "y", "width", "height"]) expect(Math.abs(reference[group][key] - actual[group][key])).toBeLessThanOrEqual(1);
  for (const key of ["x", "width", "height"]) expect(Math.abs(reference.footer[key] - actual.footer[key])).toBeLessThanOrEqual(1);
  expect(actual.control).toEqual(reference.control);
  expect(actual.footerFont).toEqual(reference.footerFont);
  expect(actual.actions).toEqual(reference.actions);
  for (const [target, name] of [[page, "portfolio"], [toolsPage, "tools"]]) {
    expect(await target.locator(".header-inner .brand-mark").evaluate(image => image.complete && image.naturalWidth > 0)).toBe(true);
    await target.screenshot({ path: testInfo.outputPath(name + "-shell.png"), fullPage: true });
    await target.locator(".site-header").screenshot({ path: testInfo.outputPath(name + "-header.png") });
    await target.locator(".site-footer").screenshot({ path: testInfo.outputPath(name + "-footer.png") });
    expect(await target.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  }
  const mobile = testInfo.project.use.viewport.width < 960;
  async function navigation(target) {
    if (mobile) await target.locator("#navigation-trigger").click();
    return target.locator(mobile ? ".mobile-links" : ".desktop-nav");
  }
  let nav = await navigation(toolsPage);
  await nav.getByRole("link", { name: labels.ui.about, exact: true }).click();
  await expect(toolsPage).toHaveURL(portfolioOrigin + "/Portfolio/about");
  await expect(toolsPage.getByRole("heading", { level: 1 })).toBeFocused();
  await toolsPage.goto(toolsOrigin);
  nav = await navigation(toolsPage);
  await nav.getByRole("link", { name: labels.ui.work, exact: true }).click();
  await expect(toolsPage).toHaveURL(portfolioOrigin + "/Portfolio/#project");
  await expect(toolsPage.locator("#project h2")).toBeFocused();
  nav = await navigation(page);
  await nav.getByRole("button", { name: labels.tools_menu.toggle }).press("ArrowDown");
  await nav.locator(".tools-shortcuts a").first().click();
  await expect(page).toHaveURL(toolsOrigin + "/json-formatter/");
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await page.goto(toolsOrigin + "/missing-shell?keep=1");
  await page.locator(".footer-links").getByRole("link", { name: labels.ui.back_to_top }).click();
  await expect(page).toHaveURL(toolsOrigin + "/missing-shell?keep=1#main-content");
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await page.locator(".header-controls").getByRole("button", { name: labels.ui[theme === "light" ? "dark_mode" : "light_mode"], exact: true }).click();
  const stored = await page.evaluate(() => ({ portfolio: localStorage.getItem("portfolio-theme"), tools: localStorage.getItem("tools-theme") }));
  expect(stored).toEqual({ portfolio: theme, tools: theme === "light" ? "dark" : "light" });
  expect(errors).toEqual([]);
});
