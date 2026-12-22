const assert = require("node:assert/strict");
const { test } = require("node:test");

const labels = Object.fromEntries(["work", "experience", "ai_workbench", "about", "tools", "blog", "contact"].map(id => [id, id]));

test("tools navigation preserves the portfolio base", async () => {
  const { buildNavigation } = await import("../shared/site/navigation.mjs");
  for (const portfolioUrl of ["http://127.0.0.1:4173/Portfolio", "http://127.0.0.1:4173/Portfolio/"]) {
    const entries = buildNavigation({ app: "tools", portfolioUrl, toolsOrigin: "http://127.0.0.1:4174", blogUrl: "", routeName: "directory", labels });
    assert.deepEqual(entries.map(item => item.id), Object.keys(labels));
    const byId = Object.fromEntries(entries.map(item => [item.id, item]));
    for (const [id, suffix] of Object.entries({ work: "#project", experience: "#experience", ai_workbench: "#ai-workbench", blog: "#blog", contact: "#contacts" })) {
      assert.equal(byId[id].href, "http://127.0.0.1:4173/Portfolio/" + suffix);
    }
    assert.equal(byId.about.href, "http://127.0.0.1:4173/Portfolio/about");
    assert.equal(byId.tools.href, "http://127.0.0.1:4174/");
    assert.deepEqual(entries.filter(item => item.active).map(item => item.id), ["tools"]);
    assert.ok(entries.every(item => Boolean(item.to) !== Boolean(item.href)));
  }
  assert.equal(buildNavigation({ app: "tools", portfolioUrl: "https://example.com/Portfolio/", toolsOrigin: "https://tools.example.com", blogUrl: "https://blog.example.com", labels }).find(item => item.id === "blog").href, "https://blog.example.com");
});

test("portfolio navigation retains local routes and optional Tools", async () => {
  const { buildNavigation } = await import("../shared/site/navigation.mjs");
  const entries = buildNavigation({ app: "portfolio", toolsOrigin: "", blogUrl: "", routeName: "about", labels });
  assert.equal(entries.some(item => item.id === "tools"), false);
  assert.deepEqual(entries.find(item => item.id === "work").to, { name: "home", hash: "#project" });
  assert.deepEqual(entries.find(item => item.id === "about").to, { name: "about" });
  assert.deepEqual(entries.filter(item => item.active).map(item => item.id), ["about"]);
  const configured = buildNavigation({ app: "portfolio", toolsOrigin: "https://tools.example.com", blogUrl: "https://blog.example.com", routeName: "home", labels });
  assert.equal(configured.find(item => item.id === "tools").href, "https://tools.example.com/");
  assert.equal(configured.find(item => item.id === "blog").href, "https://blog.example.com");
  assert.ok(configured.every(item => Boolean(item.to) !== Boolean(item.href)));
});

test("shared identity retains contact, CV, and the complete social list", async () => {
  const { siteIdentity, socialItems, siteInfo } = await import("../shared/site/site.mjs");
  assert.equal(siteIdentity.email, "ishmam.cse@gmail.com");
  assert.equal(siteIdentity.cvPath, "files/cv/ishmam_cv.pdf");
  assert.equal(siteIdentity.portfolioUrl, "https://ishmamabir.github.io/Portfolio/");
  assert.equal(siteIdentity.fullName, "Ishmam Abir Chowdhury");
  assert.deepEqual(socialItems.map(item => item.title), ["GitHub", "Mail", "LinkedIn", "Youtube", "Dev.to", "Instagram"]);
  assert.equal(socialItems.find(item => item.title === "LinkedIn").primaryContact, true);
  assert.deepEqual(siteInfo, { blogUrl: "", toolsUrl: "", devUsername: "ishmam_abir" });
});
