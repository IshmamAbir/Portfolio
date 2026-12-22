const assert = require("node:assert/strict");
const { test } = require("node:test");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");

test("tools publishing has independent exact artifacts, gated manual retry, and scoped credentials", () => {
  const workflow = fs.readFileSync(".github/workflows/deploy.yml", "utf8").replace(/\r\n/g, "\n");
  const publishing = workflow.split("\n  publish-tools:\n")[1];
  assert.ok(publishing, "tools publishing job exists");
  assert.match(workflow, /workflow_dispatch:/);
  assert.match(publishing, /needs: \[deploy-project, tools-validation\]/);
  assert.match(publishing, /TOOLS_PAGES_ENABLED == 'true'/);
  assert.match(publishing, /github\.event_name == 'workflow_dispatch'/);
  assert.match(publishing, /github\.ref == 'refs\/heads\/main'/);
  assert.match(publishing, /artifact-ids: \$\{\{ needs\.tools-validation\.outputs\.artifact-id \}\}/);
  assert.match(publishing, /repositories: tools-pages/);
  assert.match(publishing, /permission-contents: write/);
  assert.doesNotMatch(publishing, /deploy-pages@|pages: write|push --force|pull_request_target/);
  const filter = workflow.match(/grep -Eq '([^']+)'/)[1];
  for (const file of ["public/fonts/dm-sans-latin.woff2", "public/fonts/LICENSE.txt", ".node-version", "apps/tools/src/App.vue", "shared/tools/catalog.mjs", "shared/ui/SiteHeader.vue", "shared/ui/base.css", "shared/site/site.mjs", "shared/site/navigation.mjs", "public/branding/fuji-circuit-light.svg", "public/branding/fuji-circuit-dark.svg", "files/cv/ishmam_cv.pdf", "src/assets/icons/mdi.json", "scripts/build-shell-fixtures.mjs", "src/locales/en.json", "src/locales/ja.json", "src/styles/settings.scss"]) {
    assert.equal(new RegExp(filter).test(file), true, `${file} must trigger tools publication`);
  }
  const retention = workflow.split("name: Retain exact checked tools site and checksums")[1].split("  publish-tools:")[0];
  assert.match(retention, /cp -a apps\/tools\/dist\/\. output\/tools-release\/site\//);
  assert.doesNotMatch(retention, /tools-header-dist|tools-shell-dist/);
});

test("tools site syncing removes stale files, preserves git metadata, and rejects links", async t => {
  const { syncToolsSite } = await import("../scripts/sync-tools-site.mjs");
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "tools-sync-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const source = path.join(root, "source");
  const target = path.join(root, "target");
  fs.mkdirSync(source); fs.mkdirSync(path.join(target, ".git"), { recursive: true });
  fs.writeFileSync(path.join(source, "index.html"), "checked build");
  fs.writeFileSync(path.join(target, "obsolete.js"), "stale");
  fs.writeFileSync(path.join(target, ".git", "HEAD"), "preserve");
  syncToolsSite(source, target);
  assert.equal(fs.existsSync(path.join(target, "obsolete.js")), false);
  assert.equal(fs.readFileSync(path.join(target, ".git", "HEAD"), "utf8"), "preserve");
  assert.equal(fs.readFileSync(path.join(target, "index.html"), "utf8"), "checked build");
  fs.mkdirSync(path.join(source, ".git"));
  assert.throws(() => syncToolsSite(source, target), /metadata/);
  assert.equal(fs.readFileSync(path.join(target, "index.html"), "utf8"), "checked build", "validate before deleting target files");
  assert.throws(() => syncToolsSite(source, source), /overlap/);
  fs.rmdirSync(path.join(source, ".git"));
  fs.symlinkSync(target, path.join(source, "linked-checkout"), process.platform === "win32" ? "junction" : "dir");
  assert.throws(() => syncToolsSite(source, target), /regular/);
  assert.equal(fs.readFileSync(path.join(target, ".git/HEAD"), "utf8"), "preserve");
});
