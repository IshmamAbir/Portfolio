const assert = require("node:assert/strict");
const { test } = require("node:test");
const { createServer: createHttpServer } = require("node:http");

test("routed navigation preserves profile anchors, defers focus, and restores history", async (t) => {
  const { createServer } = await import("vite");
  const server = await createServer({
    server: { middlewareMode: true, hmr: { server: createHttpServer() } },
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  t.after(() => server.close());
  const { redirectProfileAnchors, scrollBehavior } = await server.ssrLoadModule("/src/router/navigation.js");
  const query = { source: "bookmark" };
  for (const hash of ["#about", "#skills", "#educations"]) {
    assert.deepEqual(redirectProfileAnchors({ name: "home", hash, query }), {
      name: "about", hash, query, replace: true,
    });
    assert.equal(redirectProfileAnchors({ name: "about", hash, query }), undefined);
    assert.equal(redirectProfileAnchors({ name: "not-found", hash, query }), undefined);
  }
  assert.equal(redirectProfileAnchors({ name: "home", hash: "#project", query }), undefined);

  const calls = [];
  const heading = {
    setAttribute: (name, value) => calls.push([name, value]),
    focus: (options) => calls.push(["focus", options]),
  };
  const main = {
    querySelector: () => heading,
  };
  const target = { ...heading, querySelector: () => null };
  let headerHeight = 80;
  let reducedMotion = false;
  const originalDocument = Object.getOwnPropertyDescriptor(globalThis, "document");
  const originalGetComputedStyle = Object.getOwnPropertyDescriptor(globalThis, "getComputedStyle");
  const originalWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: {
      matchMedia: query => {
        assert.equal(query, "(prefers-reduced-motion: reduce)");
        return { matches: reducedMotion };
      },
    },
  });
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: {
      documentElement: {},
      getElementById: id => id === "skills" ? target : null,
      querySelector: selector => selector === "main" ? main : { getBoundingClientRect: () => ({ height: headerHeight }) },
    },
  });
  Object.defineProperty(globalThis, "getComputedStyle", {
    configurable: true, value: () => ({ scrollPaddingTop: "96px" }),
  });
  t.after(() => {
    if (originalDocument) Object.defineProperty(globalThis, "document", originalDocument);
    else delete globalThis.document;
    if (originalGetComputedStyle) Object.defineProperty(globalThis, "getComputedStyle", originalGetComputedStyle);
    else delete globalThis.getComputedStyle;
    if (originalWindow) Object.defineProperty(globalThis, "window", originalWindow);
    else delete globalThis.window;
  });
  const navigation = scrollBehavior({ hash: "#skills" }, {}, null);
  assert.deepEqual(calls, []);
  assert.deepEqual(await navigation, { el: target, top: 96, behavior: "smooth" });
  assert.deepEqual(calls, [["tabindex", "-1"], ["focus", { preventScroll: true }]]);

  headerHeight = 160;
  assert.deepEqual(await scrollBehavior({ hash: "#skills" }, {}, null), { el: target, top: 160, behavior: "smooth" });
  reducedMotion = true;
  assert.deepEqual(await scrollBehavior({ hash: "#skills" }, {}, null), { el: target, top: 160, behavior: "auto" });
  assert.deepEqual(await scrollBehavior({ hash: "" }, {}, null), { top: 0 });
  assert.deepEqual(await scrollBehavior({ hash: "#missing" }, {}, null), { top: 0 });
  calls.length = 0;
  const savedPosition = { left: 0, top: 640 };
  assert.equal(await scrollBehavior({ hash: "#skills" }, {}, savedPosition), savedPosition);
  assert.deepEqual(await scrollBehavior({ hash: "" }, { matched: [] }, null), { top: 0 });
  assert.deepEqual(calls, []);
});
