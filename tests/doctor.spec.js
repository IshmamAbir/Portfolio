const assert = require("node:assert/strict");
const { test } = require("node:test");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-doctor-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.writeFileSync(path.join(root, ".node-version"), process.versions.node + "\n", "utf8");
  fs.writeFileSync(path.join(root, "package.json"), JSON.stringify({ packageManager: "npm@10.9.8", dependencies: { sample: "^1.0.0" } }), "utf8");
  fs.writeFileSync(path.join(root, "package-lock.json"), JSON.stringify({ packages: { "node_modules/sample": { version: "1.0.0" } } }), "utf8");
  return root;
}

const run = (root, ...args) => spawnSync(process.execPath, [path.resolve("scripts/doctor.mjs"), ...args], { cwd: root, encoding: "utf8" });

test("bootstrap works before packages exist and rejects a mismatched Node runtime", (t) => {
  const root = fixture(t);
  const ready = run(root, "--bootstrap");
  assert.equal(ready.status, 0, ready.stderr + ready.stdout);
  fs.writeFileSync(path.join(root, ".node-version"), "1.0.0\n", "utf8");
  const mismatch = run(root, "--bootstrap");
  assert.notEqual(mismatch.status, 0);
  assert.match(mismatch.stdout, /FAIL.*Node.*1\.0\.0/);
});

test("full doctor rejects missing and drifted locked dependencies", (t) => {
  const root = fixture(t);
  assert.match(run(root).stdout, /FAIL.*sample/);
  fs.mkdirSync(path.join(root, "node_modules/sample"), { recursive: true });
  fs.writeFileSync(path.join(root, "node_modules/sample/package.json"), '{"version":"1.1.0"}', "utf8");
  assert.match(run(root).stdout, /FAIL.*sample.*1\.0\.0/);
  fs.writeFileSync(path.join(root, "node_modules/sample/package.json"), '{"version":"1.0.0"}', "utf8");
  const ready = run(root);
  assert.equal(ready.status, 0, ready.stdout + ready.stderr);
  const browser = run(root, "--browser");
  assert.notEqual(browser.status, 0);
  assert.match(browser.stdout, /FAIL.*Chromium/);
});

test("doctor rejects unsupported flags and incompatible options", (t) => {
  const root = fixture(t);
  for (const args of [["--unknown"], ["--bootstrap", "--browser"]]) {
    const result = run(root, ...args);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Usage:/);
  }
});
