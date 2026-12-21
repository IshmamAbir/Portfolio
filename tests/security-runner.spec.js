const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const crypto = require("node:crypto");
const { execFileSync, spawnSync } = require("node:child_process");

async function api() {
  assert.ok(fs.existsSync(path.join(__dirname, "../scripts/security.mjs")), "security runner is missing");
  return import("../scripts/security.mjs");
}
function rootFor(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-security-"));
  t.after(() => {
    assert.equal(path.dirname(root), fs.realpathSync(os.tmpdir()));
    assert.ok(path.basename(root).startsWith("portfolio-security-"));
    fs.rmSync(root, { recursive: true, force: true });
  });
  return root;
}

test("security cache refuses linked parents before an outside write", async t => {
  const { secureDirectory } = await api();
  const root = rootFor(t), outside = rootFor(t);
  fs.symlinkSync(outside, path.join(root, "output"), "junction");
  assert.throws(() => secureDirectory(root, ["output", "security"]), /link|path/i);
  assert.equal(fs.existsSync(path.join(outside, "security")), false);
  assert.throws(() => secureDirectory(outside, ["..", "escape"]), /path/i);
});

test("scanner archive verification rejects changed bytes", async () => {
  const { verifyArchive } = await api();
  const bytes = Buffer.from("known archive bytes");
  const hash = crypto.createHash("sha256").update(bytes).digest("hex");
  assert.doesNotThrow(() => verifyArchive(bytes, hash));
  assert.throws(() => verifyArchive(Buffer.from("changed archive bytes"), hash), /checksum/i);
});

test("verified archive writes use exclusive creation and never overwrite an existing target", async t => {
  const { saveVerifiedArchive, scannerDownloadUrl } = await api();
  assert.equal(typeof saveVerifiedArchive, "function");
  const root = rootFor(t), file = path.join(root, "archive.zip");
  const bytes = Buffer.from("verified artifact");
  const digest = crypto.createHash("sha256").update(bytes).digest("hex");
  assert.throws(() => saveVerifiedArchive(file, Buffer.from("wrong"), digest));
  assert.equal(fs.existsSync(file), false);
  saveVerifiedArchive(file, bytes, digest);
  assert.deepEqual(fs.readFileSync(file), bytes);
  assert.throws(() => saveVerifiedArchive(file, bytes, digest));
  assert.deepEqual(fs.readFileSync(file), bytes);
  assert.equal(scannerDownloadUrl("linux-x64"), "https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_linux_x64.tar.gz");
  assert.throws(() => scannerDownloadUrl("../../external"));
});

test("scanner readiness fails on missing tools and shallow repositories without changing index", async t => {
  const { securityReadiness } = await api();
  const root = rootFor(t);
  fs.copyFileSync(path.join(__dirname, "../security-policy.json"), path.join(root, "security-policy.json"));
  execFileSync("git", ["-c", "init.templateDir=", "init", "--quiet"], { cwd: root });
  const index = execFileSync("git", ["ls-files", "--stage", "-z"], { cwd: root });
  assert.throws(() => securityReadiness(root), /missing|setup/i);
  fs.writeFileSync(path.join(root, ".git/shallow"), "0123456789012345678901234567890123456789\n", "utf8");
  assert.throws(() => securityReadiness(root), /shallow/i);
  assert.deepEqual(execFileSync("git", ["ls-files", "--stage", "-z"], { cwd: root }), index);
});

test("scanner subprocess environment strips inherited bypasses and repository redirection", async () => {
  const { safeEnvironment } = await api();
  const env = safeEnvironment({ PATH: "bin", GIT_DIR: "other", GIT_CONFIG_COUNT: "1", GITLEAKS_CONFIG: "skip.toml", npm_config_omit: "dev", NODE_OPTIONS: "--require=attack.js", SYSTEMROOT: "windows" });
  assert.equal(env.GIT_DIR, undefined);
  assert.equal(env.GITLEAKS_CONFIG, undefined);
  assert.equal(env.npm_config_omit, undefined);
  assert.equal(env.NODE_OPTIONS, undefined);
  assert.equal(env.PATH, "bin");
  assert.equal(env.GIT_CONFIG_NOSYSTEM, "1");
  assert.equal(env.GIT_NO_REPLACE_OBJECTS, "1");
  assert.equal(env.GIT_CONFIG_KEY_0, "advice.graftFileDeprecated");
  assert.equal(env.GIT_CONFIG_VALUE_0, "false");
});

test("security CLI rejects unknown commands and missing language reports", async t => {
  await api();
  const runner = path.join(__dirname, "../scripts/security.mjs");
  for (const args of [["unknown"], ["codeql", rootFor(t), "--language", "actions"], ["codeql", ".", "--language", "unknown"]]) {
    const result = spawnSync(process.execPath, [runner, ...args], { encoding: "utf8", cwd: path.join(__dirname, "..") });
    assert.notEqual(result.status, 0);
    assert.equal(result.stdout.includes('"status": "PASS"'), false);
  }
});

test("doctor security mode rejects a missing scanner before reporting readiness", async t => {
  const root = rootFor(t);
  fs.writeFileSync(path.join(root, "package.json"), JSON.stringify({ packageManager: "npm@10.9.8" }), "utf8");
  fs.writeFileSync(path.join(root, ".node-version"), "22.23.2\n", "utf8");
  fs.copyFileSync(path.join(__dirname, "../security-policy.json"), path.join(root, "security-policy.json"));
  execFileSync("git", ["-c", "init.templateDir=", "init", "--quiet"], { cwd: root });
  const { inspectEnvironment } = await import("../scripts/doctor.mjs");
  const row = inspectEnvironment({ root, bootstrap: true, security: true }).find(row => row.name === "Security");
  assert.equal(row?.status, "FAIL");
});
