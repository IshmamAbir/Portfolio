const assert = require("node:assert/strict");
const { test } = require("node:test");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const script = path.resolve("scripts/release.cjs");
const commit = "0123456789abcdef0123456789abcdef01234567";

function fixture(t) {
  const temporaryRoot = fs.realpathSync(os.tmpdir());
  const directory = fs.mkdtempSync(path.join(temporaryRoot, "portfolio-release-"));
  t.after(() => {
    const resolved = fs.realpathSync(directory);
    assert.equal(path.dirname(resolved).toLowerCase(), temporaryRoot.toLowerCase());
    fs.rmSync(resolved, { recursive: true, force: true });
  });
  fs.mkdirSync(path.join(directory, "dist"));
  fs.writeFileSync(path.join(directory, "dist", "index.html"), "checked homepage", "utf8");
  fs.writeFileSync(path.join(directory, "package.json"), JSON.stringify({ version: "2.0.0" }), "utf8");
  fs.writeFileSync(path.join(directory, "package-lock.json"), JSON.stringify({ version: "2.0.0", packages: { "": { version: "2.0.0" } } }), "utf8");
  return directory;
}

function run(directory, args = [], sha = commit) {
  return spawnSync(process.execPath, [script, ...args], {
    cwd: directory,
    env: { ...process.env, GITHUB_SHA: sha },
    encoding: "utf8",
  });
}

test("release validation rejects each inconsistent manifest version before writing a marker", (t) => {
  const directory = fixture(t);
  const valid = run(directory);
  assert.equal(valid.status, 0, valid.stderr);
  assert.equal(fs.existsSync(path.join(directory, "dist", "release.json")), false);

  for (const lock of [
    { version: "2.0.1", packages: { "": { version: "2.0.0" } } },
    { version: "2.0.0", packages: { "": { version: "2.0.1" } } },
    { version: "2.0.0", packages: {} },
  ]) {
    fs.writeFileSync(path.join(directory, "package-lock.json"), JSON.stringify(lock), "utf8");
    const result = run(directory, ["--write-marker"]);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /version/i);
    assert.equal(fs.existsSync(path.join(directory, "dist", "release.json")), false);
  }
});

test("release marker identifies the checked version and full commit without modifying the build", (t) => {
  const directory = fixture(t);
  const result = run(directory, ["--write-marker"]);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(directory, "dist", "release.json"), "utf8")), {
    version: "2.0.0",
    commit,
  });
  assert.equal(fs.readFileSync(path.join(directory, "dist", "index.html"), "utf8"), "checked homepage");
});

test("release marker rejects a short or invalid CI commit instead of mislabeling the build", (t) => {
  const directory = fixture(t);
  for (const sha of ["", "0123456", "g".repeat(40)]) {
    const result = run(directory, ["--write-marker"], sha);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /commit|SHA/);
    assert.equal(fs.existsSync(path.join(directory, "dist", "release.json")), false);
  }
});
