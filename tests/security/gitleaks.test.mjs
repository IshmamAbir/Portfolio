import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import { scanSecrets, securityReadiness, safeEnvironment } from "../../scripts/security.mjs";
import { gradeFindings, loadPolicy, validatePolicy, exceptionDigest } from "../../scripts/security-policy.mjs";

const scanner = securityReadiness(process.cwd());
function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-security-live-"));
  t.after(() => {
    assert.equal(path.dirname(root), fs.realpathSync(os.tmpdir()));
    assert.ok(path.basename(root).startsWith("portfolio-security-live-"));
    fs.rmSync(root, { recursive: true, force: true });
  });
  const git = args => execFileSync("git", ["-c", "core.hooksPath=", ...args], { cwd: root, env: safeEnvironment(), encoding: "utf8" });
  git(["-c", "init.templateDir=", "init", "--quiet"]);
  git(["config", "core.autocrlf", "false"]);
  fs.writeFileSync(path.join(root, "notes.txt"), "Baseline user note\n", "utf8");
  git(["add", "notes.txt"]);
  const commit = () => git(["-c", "user.name=Security Fixture", "-c", "user.email=fixture@example.invalid", "-c", "commit.gpgSign=false", "commit", "--quiet", "-m", "fixture"]);
  commit();
  fs.writeFileSync(path.join(root, "notes.txt"), "Staged user note\n", "utf8"); git(["add", "notes.txt"]);
  fs.appendFileSync(path.join(root, "notes.txt"), "Unstaged user note\n", "utf8");
  const token = ["ghp", crypto.randomBytes(32).toString("hex").slice(0, 36)].join("_");
  return { root, git, commit, token };
}

test("real scanner accepts clean files and catches untracked secrets despite inline allow", t => {
  const { root, git, token } = fixture(t);
  const before = git(["ls-files", "--stage", "-z"]);
  assert.deepEqual(scanSecrets({ root, scanner }), []);
  fs.writeFileSync(path.join(root, "untracked.js"), 'const token = "' + token + '"; // gitleaks:allow\n', "utf8");
  const findings = scanSecrets({ root, scanner });
  assert.ok(findings.length > 0);
  assert.equal(JSON.stringify(findings).includes(token), false);
  assert.equal(git(["ls-files", "--stage", "-z"]), before);
  assert.equal(fs.readFileSync(path.join(root, "notes.txt"), "utf8"), "Staged user note\nUnstaged user note\n");
  for (const run of fs.readdirSync(path.join(root, "output/security"))) {
    assert.equal(fs.existsSync(path.join(root, "output/security", run, "working-raw.json")), false);
    assert.equal(fs.existsSync(path.join(root, "output/security", run, "tree")), false);
  }
});

test("real scanner catches deleted historical secrets", t => {
  const { root, git, commit, token } = fixture(t);
  fs.writeFileSync(path.join(root, "deleted.js"), 'const key = "' + token + '";\n', "utf8");
  git(["add", "deleted.js"]); commit();
  fs.unlinkSync(path.join(root, "deleted.js")); git(["add", "deleted.js"]); commit();
  const before = git(["ls-files", "--stage", "-z"]);
  const findings = scanSecrets({ root, scanner, mode: "history" });
  assert.ok(findings.some(finding => finding.file.endsWith("deleted.js")));
  assert.equal(JSON.stringify(findings).includes(token), false);
  assert.equal(git(["ls-files", "--stage", "-z"]), before);
});

test("a tracked working deletion is preserved and does not stop other scan scopes", t => {
  const { root, git } = fixture(t);
  fs.unlinkSync(path.join(root, "notes.txt"));
  const before = git(["ls-files", "--stage", "-z"]);
  assert.deepEqual(scanSecrets({ root, scanner }), []);
  assert.deepEqual(scanSecrets({ root, scanner, mode: "index" }), []);
  assert.equal(fs.existsSync(path.join(root, "notes.txt")), false);
  assert.equal(git(["ls-files", "--stage", "-z"]), before);
});

test("real scanner catches a staged-only secret removed from working bytes", t => {
  const { root, git, token } = fixture(t);
  fs.writeFileSync(path.join(root, "staged.js"), 'const key = "' + token + '";\n', "utf8");
  git(["add", "staged.js"]);
  fs.writeFileSync(path.join(root, "staged.js"), "// clean working copy\n", "utf8");
  const before = git(["ls-files", "--stage", "-z"]);
  assert.ok(scanSecrets({ root, scanner, mode: "index" }).length > 0);
  assert.equal(git(["ls-files", "--stage", "-z"]), before);
});

test("real history scan ignores replacement refs and binary diff hiding", t => {
  const { root, git, commit, token } = fixture(t);
  fs.writeFileSync(path.join(root, ".gitattributes"), "*.bin binary\n", "utf8");
  fs.writeFileSync(path.join(root, "deleted.bin"), Buffer.from('binary\0token="' + token + '"\n'));
  git(["add", ".gitattributes", "deleted.bin"]); commit();
  const secretCommit = git(["rev-parse", "HEAD"]).trim();
  const parent = git(["rev-parse", "HEAD^"]).trim();
  fs.unlinkSync(path.join(root, "deleted.bin")); git(["add", "deleted.bin"]); commit();
  const tree = git(["rev-parse", "HEAD^{tree}"]).trim();
  const replacement = git(["-c", "user.name=Fixture", "-c", "user.email=fixture@example.invalid", "commit-tree", tree, "-p", parent, "-m", "replacement"]).trim();
  git(["replace", secretCommit, replacement]);
  assert.ok(scanSecrets({ root, scanner, mode: "history" }).length > 0);
});

for (const mode of ["working", "index"]) test("real scanner catches binary plaintext secrets in " + mode, t => {
  const { root, git, token } = fixture(t);
  fs.writeFileSync(path.join(root, "binary.bin"), Buffer.from('binary\0token="' + token + '"\n'));
  if (mode === "index") {
    git(["add", "binary.bin"]);
    fs.writeFileSync(path.join(root, "binary.bin"), "clean working copy\n", "utf8");
  }
  const before = git(["ls-files", "--stage", "-z"]);
  const findings = scanSecrets({ root, scanner, mode });
  assert.ok(findings.some(finding => finding.file === "binary.bin"));
  assert.equal(JSON.stringify(findings).includes(token), false);
  assert.equal(git(["ls-files", "--stage", "-z"]), before);
});

test("inherited Git and scanner config cannot redirect or suppress a real scan", t => {
  const { root, git, token } = fixture(t);
  fs.writeFileSync(path.join(root, "untracked.js"), 'const key = "' + token + '";\n', "utf8");
  const changes = { GIT_DIR: path.join(root, "missing-git"), GITLEAKS_CONFIG_TOML: 'title="empty"\n' };
  const previous = Object.fromEntries(Object.keys(changes).map(key => [key, process.env[key]]));
  const before = git(["ls-files", "--stage", "-z"]);
  try {
    Object.assign(process.env, changes);
    assert.ok(scanSecrets({ root, scanner }).length > 0);
  } finally {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key]; else process.env[key] = value;
    }
  }
  assert.equal(git(["ls-files", "--stage", "-z"]), before);
});

test("a rejected linked input leaves no exported credential files", t => {
  const { root, token } = fixture(t);
  const outside = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-security-outside-"));
  t.after(() => {
    assert.equal(path.dirname(outside), fs.realpathSync(os.tmpdir()));
    assert.ok(path.basename(outside).startsWith("portfolio-security-outside-"));
    fs.rmSync(outside, { recursive: true, force: true });
  });
  fs.writeFileSync(path.join(root, "a-token.js"), 'const key = "' + token + '";\n', "utf8");
  fs.writeFileSync(path.join(outside, "outside.txt"), "outside baseline", "utf8");
  fs.symlinkSync(outside, path.join(root, "z-linked"), "junction");
  assert.throws(() => scanSecrets({ root, scanner }), /link/i);
  for (const run of fs.readdirSync(path.join(root, "output/security"))) assert.equal(fs.existsSync(path.join(root, "output/security", run, "tree")), false);
  assert.equal(fs.readFileSync(path.join(outside, "outside.txt"), "utf8"), "outside baseline");
});

test("real readiness rejects changed cached executable and archive bytes", t => {
  const { root, git } = fixture(t);
  fs.copyFileSync("security-policy.json", path.join(root, "security-policy.json"));
  const directory = path.join(root, path.relative(process.cwd(), scanner.directory));
  fs.mkdirSync(directory, { recursive: true });
  const archive = path.join(directory, path.basename(scanner.archive));
  const executable = path.join(directory, path.basename(scanner.executable));
  fs.copyFileSync(scanner.archive, archive);
  fs.copyFileSync(scanner.executable, executable);
  const before = git(["ls-files", "--stage", "-z"]);
  assert.equal(securityReadiness(root).version, "8.30.1");
  fs.appendFileSync(executable, "changed");
  assert.throws(() => securityReadiness(root), /executable checksum/);
  fs.copyFileSync(scanner.executable, executable);
  fs.appendFileSync(archive, "changed");
  assert.throws(() => securityReadiness(root), /archive checksum/);
  assert.equal(git(["ls-files", "--stage", "-z"]), before);
});

for (const mode of ["working", "index", "history"]) test("one exception cannot waive two same-line secrets in " + mode, t => {
  const { root, git, commit, token } = fixture(t);
  const other = ["ghp", crypto.randomBytes(32).toString("hex").slice(0, 36)].join("_");
  fs.writeFileSync(path.join(root, "two.js"), 'const a = "' + token + '"; const b = "' + other + '";\n', "utf8");
  if (mode !== "working") git(["add", "two.js"]);
  if (mode === "history") commit();
  const findings = scanSecrets({ root, scanner, mode }).filter(finding => finding.rule === "github-pat" && finding.file === "two.js");
  assert.equal(findings.length, 2, "Distinct matches on one line need distinct identities");
  assert.equal(new Set(findings.map(finding => finding.identity.fingerprint)).size, 2);
  const policy = loadPolicy();
  policy.exceptions = [{ scanner: "gitleaks", identity: findings[0].identity, kind: "false-positive", reason: "Synthetic fixture only", approvedBy: "Fixture human", approvalReference: "synthetic-test-only", approvedAt: new Date(Date.now() - 1000).toISOString(), expiresAt: new Date(Date.now() + 86400000).toISOString() }];
  validatePolicy(policy);
  const result = gradeFindings(findings, policy, { approvalDigest: exceptionDigest(policy) });
  assert.equal(result.waived, 1);
  assert.equal(result.status, "FAIL");
  assert.equal(JSON.stringify(result).includes(token) || JSON.stringify(result).includes(other), false);
});
