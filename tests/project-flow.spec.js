const assert = require("node:assert/strict");
const { test } = require("node:test");
const { createServer: createHttpServer } = require("node:http");

test("project sketches retain localized paths, alternative outcomes, and the email task lane", async (t) => {
  const { createServer } = await import("vite");
  const server = await createServer({
    server: { middlewareMode: true, hmr: { server: createHttpServer() } },
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  t.after(() => server.close());
  const { PortfolioService } = await server.ssrLoadModule("/src/services/portfolio.service.js");
  const { ProjectClass } = await server.ssrLoadModule("/src/model/Project.model.js");
  const { default: i18n } = await server.ssrLoadModule("/src/includes/i18n.js");
  const originalLocale = i18n.global.locale.value;
  t.after(() => { i18n.global.locale.value = originalLocale; });
  const projects = await PortfolioService.getProjects();
  const featured = projects.filter(project => project.featured);
  assert.equal(featured.length, 3);

  for (const locale of ["en", "ja"]) {
    i18n.global.locale.value = locale;
    for (const project of featured) {
      const flow = project.getLocalizedProperty("architecture");
      assert.equal(flow, project.architecture[locale]);
      assert.ok(flow.scenario && flow.response);
      assert.ok(flow.nodes.length >= 4);
      assert.ok(flow.nodes.every(node => node.name && node.detail && node.icon));
      assert.ok(flow.nodes.slice(0, -1).every(node => node.transfer));
      assert.equal(JSON.stringify(flow).includes("\uFFFD"), false);
    }
    const transaction = featured.find(project => project.id === 6).getLocalizedProperty("architecture");
    assert.deepEqual(transaction.outcomes.map(outcome => outcome.icon), ["mdi-check-circle-outline", "mdi-undo-variant"]);
    assert.equal(transaction.background, undefined);
    const banking = featured.find(project => project.id === 8).getLocalizedProperty("architecture");
    assert.match(banking.background.trigger, /AfterCreate/);
    assert.equal(banking.background.nodes.length, 3);
    assert.equal(banking.background.nodes.at(-1).icon, "mdi-email-outline");
  }

  const englishOnly = new ProjectClass({ architecture_en: featured[0].architecture.en });
  assert.equal(englishOnly.getLocalizedProperty("architecture"), featured[0].architecture.en);
  assert.equal(projects.find(project => !project.featured).getLocalizedProperty("architecture"), undefined);
});
