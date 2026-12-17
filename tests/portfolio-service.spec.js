const assert = require("node:assert/strict");
const { test } = require("node:test");
const { createServer: createHttpServer } = require("node:http");

test("articles are modeled and request parameters and failures are preserved", async (t) => {
  const { createServer } = await import("vite");
  const server = await createServer({
    server: { middlewareMode: true, hmr: { server: createHttpServer() } },
    // This SSR check must not rewrite a running dev server's browser cache.
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  t.after(() => server.close());
  const { PortfolioService } = await server.ssrLoadModule(
    "/src/services/portfolio.service.js"
  );
  const { ArticleClass } = await server.ssrLoadModule("/src/model/Article.model.js");
  const articles = [{
    id: 1,
    title: "Article",
    url: "https://dev.to/author/article",
    published_at: "2026-11-20T09:00:00Z",
    reading_time_minutes: 4,
    public_reactions_count: 12,
    cover_image: "https://dev-to-uploads.s3.amazonaws.com/uploads/articles/cover.jpg",
    social_image: "https://dev.to/social-image.png",
  }];
  const fetch = t.mock.method(globalThis, "fetch", async (url) => {
    const query = new URL(url).searchParams;
    assert.equal(query.get("username"), "name with spaces");
    assert.equal(query.get("order"), "created_at desc");
    return { ok: true, json: async () => articles };
  });

  const result = await PortfolioService.getBlogArticles("name with spaces");
  assert.equal(result.length, 1);
  assert.ok(result[0] instanceof ArticleClass);
  assert.equal(result[0].title, "Article");
  assert.equal(result[0].url, articles[0].url);
  assert.equal(result[0].publishedAt, "2026-11-20T09:00:00.000Z");
  assert.equal(result[0].readingTime, 4);
  assert.equal(result[0].reactionCount, 12);
  assert.equal(result[0].coverImage, articles[0].cover_image);
  assert.equal(result[0].getLocalizedProperty("title"), "Article");

  fetch.mock.mockImplementation(async () => ({ ok: true, json: async () => [] }));
  assert.deepEqual(await PortfolioService.getBlogArticles("name"), []);
  fetch.mock.mockImplementation(async () => ({ ok: true, json: async () => ({}) }));
  await assert.rejects(PortfolioService.getBlogArticles("name"), /Invalid article response/);
  fetch.mock.mockImplementation(async () => ({
    ok: true,
    json: async () => [
      { id: 2, title: "Unsafe link", url: "javascript:alert(1)" },
      { id: 3, title: "", url: "https://dev.to/author/empty" },
    ],
  }));
  assert.deepEqual(await PortfolioService.getBlogArticles("name"), []);

  const incompleteArticle = new ArticleClass({ title: "No metadata", url: articles[0].url });
  assert.equal(incompleteArticle.publishedAt, null);
  assert.equal(incompleteArticle.readingTime, null);
  assert.equal(incompleteArticle.reactionCount, 0);
  assert.equal(incompleteArticle.coverImage, "");
  assert.equal(new ArticleClass({ cover_image: null, social_image: articles[0].social_image }).coverImage, articles[0].social_image);
  for (const cover_image of [null, 12, "javascript:alert(1)", "data:image/png;base64,invalid"]) {
    assert.equal(new ArticleClass({ cover_image }).coverImage, "");
  }
  for (const public_reactions_count of [null, -1, 1.5, "12", Infinity]) {
    assert.equal(new ArticleClass({ public_reactions_count }).reactionCount, 0);
  }

  const rankedArticles = [12, 0, 35, 8].map((public_reactions_count, id) => ({ ...articles[0], id, public_reactions_count }));
  fetch.mock.mockImplementation(async () => ({ ok: true, json: async () => rankedArticles }));
  const rankedResult = await PortfolioService.getBlogArticles("name");
  assert.deepEqual(rankedResult.map(article => article.reactionCount), [35, 12, 8, 0]);
  assert.deepEqual(rankedArticles.map(article => article.public_reactions_count), [12, 0, 35, 8]);
  const { default: i18n } = await server.ssrLoadModule("/src/includes/i18n.js");
  assert.equal(i18n.global.t("writing.reactions", 0, { locale: "en" }), "0 reactions");
  assert.equal(i18n.global.t("writing.reactions", 1, { locale: "en" }), "1 reaction");
  assert.equal(i18n.global.t("writing.reactions", 35, { locale: "en" }), "35 reactions");
  assert.equal(i18n.global.t("writing.reactions", 35, { locale: "ja" }), "35 \u30ea\u30a2\u30af\u30b7\u30e7\u30f3");
  fetch.mock.mockImplementation(async () => ({ ok: false, status: 503 }));
  await assert.rejects(PortfolioService.getBlogArticles("name"), /503/);
  fetch.mock.mockImplementation(async () => {
    throw new Error("Offline");
  });
  await assert.rejects(PortfolioService.getBlogArticles("name"), /Offline/);
});

test("the profile models localized AI areas and supports fallback and optional content", async (t) => {
  const { createServer } = await import("vite");
  const server = await createServer({
    server: { middlewareMode: true, hmr: { server: createHttpServer() } },
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  t.after(() => server.close());
  const { PortfolioService } = await server.ssrLoadModule("/src/services/portfolio.service.js");
  const { UserInfoClass } = await server.ssrLoadModule("/src/model/User.model.js");
  const { userData } = await server.ssrLoadModule("/src/data/portfolio.data.js");
  const { default: i18n } = await server.ssrLoadModule("/src/includes/i18n.js");
  const originalLocale = i18n.global.locale.value;
  t.after(() => { i18n.global.locale.value = originalLocale; });

  const user = await PortfolioService.getUserInfo();
  assert.ok(user instanceof UserInfoClass);
  const expectedTools = [
    ["Codex", "Gemini CLI", "Antigravity"],
    ["Hermes", "OpenClaw", "MCP"],
    ["Ollama", "oMLX", "MLX", "Gemma", "Qwen"],
  ];
  for (const locale of ["en", "ja"]) {
    i18n.global.locale.value = locale;
    const workbench = user.getLocalizedProperty("aiWorkbench");
    assert.equal(workbench, userData[`ai_workbench_${locale}`]);
    assert.ok(workbench.introduction.length > 0);
    assert.deepEqual(workbench.areas.map(area => area.id), ["development", "automation", "local-models"]);
    assert.deepEqual(workbench.areas.map(area => area.tools), expectedTools);
    assert.ok(workbench.areas.every(area => area.title && area.description));
    assert.deepEqual(workbench.practices.map(practice => practice.id), ["goals", "evaluation", "guardrails", "context", "recovery", "improvement"]);
    assert.ok(workbench.practices.every(practice => practice.title.trim() && practice.description.trim()));
    assert.equal(JSON.stringify(workbench).includes("\uFFFD"), false);
    assert.deepEqual(Object.keys(i18n.global.getLocaleMessage(locale).ai_workbench).sort(), ["eyebrow", "hero_link", "practices_intro", "practices_title", "title"]);
  }
  assert.notEqual(user.aiWorkbench.en.introduction, user.aiWorkbench.ja.introduction);
  const fallbackUser = new UserInfoClass({ ...userData, ai_workbench_ja: undefined });
  assert.equal(fallbackUser.getLocalizedProperty("aiWorkbench"), userData.ai_workbench_en);
  const profileWithoutWorkbench = new UserInfoClass({ ...userData, ai_workbench_en: undefined, ai_workbench_ja: undefined });
  assert.equal(profileWithoutWorkbench.getLocalizedProperty("aiWorkbench"), undefined);
});
