const assert = require("node:assert/strict");
const { test } = require("node:test");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

test("static entries preserve branding paths and identify their own shared URL", (t) => {
  const temporaryRoot = fs.realpathSync(os.tmpdir());
  const fixture = fs.mkdtempSync(path.join(temporaryRoot, "portfolio-static-"));
  t.after(() => {
    const resolved = fs.realpathSync(fixture);
    assert.equal(path.dirname(resolved).toLowerCase(), temporaryRoot.toLowerCase());
    fs.rmSync(resolved, { recursive: true, force: true });
  });
  fs.mkdirSync(path.join(fixture, "dist"));
  fs.mkdirSync(path.join(fixture, "files", "cv"), { recursive: true });
  fs.writeFileSync(path.join(fixture, "files", "cv", "sample.pdf"), "fixture");
  const html = '<!DOCTYPE html><meta property="og:url" content="https://example.test/Portfolio/" /><link rel="icon" href="/Portfolio/branding/favicon.svg" />';
  fs.writeFileSync(path.join(fixture, "dist", "index.html"), html, "utf8");

  const result = spawnSync(process.execPath, [path.resolve("scripts/postbuild.cjs")], { cwd: fixture, encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  const about = fs.readFileSync(path.join(fixture, "dist", "about", "index.html"), "utf8");
  const missing = fs.readFileSync(path.join(fixture, "dist", "404.html"), "utf8");
  assert.match(about, /content="https:\/\/example\.test\/Portfolio\/about\/"/);
  assert.doesNotMatch(missing, /property="og:url"/);
  for (const output of [about, missing]) assert.match(output, /href="\/Portfolio\/branding\/favicon\.svg"/);
  assert.equal(fs.readFileSync(path.join(fixture, "dist", "index.html"), "utf8"), html);
  assert.equal(fs.readFileSync(path.join(fixture, "dist", "files", "cv", "sample.pdf"), "utf8"), "fixture");
});
