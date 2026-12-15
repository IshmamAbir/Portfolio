const assert = require("node:assert/strict");
const { test } = require("node:test");
const { createServer: createHttpServer } = require("node:http");

test("project stars cache for one hour and tolerate API and storage failures", async (t) => {
  const { createServer } = await import("vite");
  const server = await createServer({
    server: { middlewareMode: true, hmr: { server: createHttpServer() } },
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  t.after(() => server.close());
  const { PortfolioService } = await server.ssrLoadModule("/src/services/portfolio.service.js");
  const values = new Map();
  const storageDescriptor = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (key) => values.get(key),
      setItem: (key, value) => values.set(key, value),
    },
  });
  t.after(() => {
    if (storageDescriptor) Object.defineProperty(globalThis, "localStorage", storageDescriptor);
    else delete globalThis.localStorage;
  });
  const now = 1800000000000;
  t.mock.method(Date, "now", () => now);
  const fetch = t.mock.method(globalThis, "fetch", async (url) => {
    assert.equal(url, "https://api.github.com/repos/owner/repo");
    return { ok: true, json: async () => ({ stargazers_count: 0 }) };
  });
  const url = "https://github.com/Owner/Repo";
  const cacheKey = "portfolio-github-stars-v1:owner/repo";

  // Loading local project content never waits for GitHub.
  const projects = await PortfolioService.getProjects();
  assert.ok(projects.length > 0);
  assert.ok(projects.every(project => project.starCount === null));
  assert.equal(fetch.mock.callCount(), 0);
  for (const invalidUrl of [undefined, "bad URL", "https://example.com/owner/repo", "http://github.com/owner/repo", "https://github.com/owner", "https://github.com/owner/repo/issues"]) {
    assert.equal(await PortfolioService.getProjectStarCount(invalidUrl), null);
  }
  assert.equal(fetch.mock.callCount(), 0);

  assert.equal(await PortfolioService.getProjectStarCount(url), 0);
  assert.deepEqual(JSON.parse(values.get(cacheKey)), { count: 0, fetchedAt: now });
  assert.equal(await PortfolioService.getProjectStarCount(`${url}.git/`), 0);
  assert.equal(fetch.mock.callCount(), 1);

  values.set(cacheKey, JSON.stringify({ count: 42, fetchedAt: now - 3600000 + 1 }));
  assert.equal(await PortfolioService.getProjectStarCount(url), 42);
  assert.equal(fetch.mock.callCount(), 1);
  values.set(cacheKey, JSON.stringify({ count: 42, fetchedAt: now - 3600000 }));
  assert.equal(await PortfolioService.getProjectStarCount(url), 0);
  assert.equal(fetch.mock.callCount(), 2);

  for (const invalidCache of ["{", "null", JSON.stringify({ count: -1, fetchedAt: now }), JSON.stringify({ count: 12, fetchedAt: now + 1 }), JSON.stringify({ count: 12, fetchedAt: String(now) })]) {
    values.set(cacheKey, invalidCache);
    const calls = fetch.mock.callCount();
    assert.equal(await PortfolioService.getProjectStarCount(url), 0);
    assert.equal(fetch.mock.callCount(), calls + 1);
  }
  values.clear();
  fetch.mock.mockImplementation(async () => ({ ok: true, json: async () => ({ stargazers_count: 12 }) }));
  assert.equal(await PortfolioService.getProjectStarCount("https://github.com/owner/other"), 12);
  assert.equal(values.has(cacheKey), false);

  for (const invalidCount of [undefined, null, -1, 1.5, "12"]) {
    fetch.mock.mockImplementation(async () => ({ ok: true, json: async () => ({ stargazers_count: invalidCount }) }));
    assert.equal(await PortfolioService.getProjectStarCount(url), null);
    assert.equal(values.has(cacheKey), false);
  }
  for (const status of [403, 404, 429, 503]) {
    fetch.mock.mockImplementation(async () => ({ ok: false, status }));
    assert.equal(await PortfolioService.getProjectStarCount(url), null);
  }
  fetch.mock.mockImplementation(async () => { throw new Error("Offline"); });
  assert.equal(await PortfolioService.getProjectStarCount(url), null);
  fetch.mock.mockImplementation(async () => ({ ok: true, json: async () => { throw new Error("Invalid JSON"); } }));
  assert.equal(await PortfolioService.getProjectStarCount(url), null);
  assert.equal(values.has(cacheKey), false);

  fetch.mock.mockImplementation(async () => ({ ok: true, json: async () => ({ stargazers_count: 24 }) }));
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    get() { throw new Error("Storage blocked"); },
  });
  assert.equal(await PortfolioService.getProjectStarCount(url), 24);
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: { getItem: () => null, setItem() { throw new Error("Storage full"); } },
  });
  assert.equal(await PortfolioService.getProjectStarCount(url), 24);

  const { default: i18n } = await server.ssrLoadModule("/src/includes/i18n.js");
  assert.equal(i18n.global.t("work.stars", 0, { locale: "en" }), "0 GitHub stars");
  assert.equal(i18n.global.t("work.stars", 1, { locale: "en" }), "1 GitHub star");
  assert.equal(i18n.global.t("work.stars", 24, { locale: "ja" }), "GitHub\u306e\u30b9\u30bf\u30fc 24\u500b");
});
