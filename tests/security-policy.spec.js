const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const now = Date.parse("2026-12-18T00:00:00Z");
const policyFixture = loadPolicy => ({ ...loadPolicy(), exceptions: [] });
async function api() {
  assert.ok(fs.existsSync(path.join(__dirname, "../scripts/security-policy.mjs")), "security grading module is missing");
  const module = await import("../scripts/security-policy.mjs");
  return { ...module, sarifFindings: (report, language) => module.sarifFindings(report, language, {
    expectedFiles: [language === "actions" ? ".github/workflows/example.yml" : "src/Example.vue"],
    queryDigest: crypto.createHash("sha256").update(JSON.stringify(["test/security"])).digest("hex"),
  }) };
}
const counts = severity => ({ info: 0, low: 0, moderate: 0, high: 0, critical: 0, total: severity ? 1 : 0, ...(severity ? { [severity]: 1 } : {}) });
function audit(severity) {
  return { auditReportVersion: 2, metadata: { vulnerabilities: counts(severity) }, vulnerabilities: severity ? {
    sample: { severity, isDirect: false, nodes: ["node_modules/sample"], via: [{ source: 123, severity, name: "sample" }] },
  } : {} };
}
const lock = { packages: { "node_modules/sample": { version: "1.2.3", dev: true } } };
function sarif(score, language = "javascript-typescript") {
  const file = language === "actions" ? ".github/workflows/example.yml" : "src/Example.vue";
  const rules = [{ id: "test/security", properties: { "security-severity": score ?? "5.0" } }];
  return { version: "2.1.0", runs: [{
    tool: { driver: { name: "CodeQL", semanticVersion: "2.27.6", rules }, extensions: [{ name: "codeql/" + (language === "actions" ? "actions" : "javascript") + "-queries", rules }] },
    invocations: [{ executionSuccessful: true, toolExecutionNotifications: [{ descriptor: { id: (language === "actions" ? "actions" : "js") + "/diagnostics/successfully-extracted-files" }, locations: [{ physicalLocation: { artifactLocation: { uri: file } } }] }] }],
    properties: { language },
    results: score === null ? [] : [{ ruleId: "test/security", ruleIndex: 0, partialFingerprints: { primaryLocationLineHash: "abc:1" }, locations: [{ physicalLocation: { artifactLocation: { uri: file }, region: { startLine: 2 } } }] }],
  }] };
}

test("security policy locks severity and validates exact expiring exceptions", async () => {
  const { loadPolicy, validatePolicy } = await api();
  const policy = policyFixture(loadPolicy);
  assert.equal(policy.minimumSeverity, "high");
  assert.equal(policy.gitleaks.version, "8.30.1");
  const exception = { scanner: "npm", identity: { advisory: "123", package: "sample", version: "1.2.3" }, kind: "accepted-risk", reason: "Reviewed temporary risk", approvedBy: "human", approvalReference: "task-1", approvedAt: "2026-12-17T00:00:00Z", expiresAt: "2027-01-01T00:00:00Z" };
  assert.doesNotThrow(() => validatePolicy({ ...policy, exceptions: [exception] }, now));
  for (const change of [{ expiresAt: "2026-12-18T00:00:00Z" }, { expiresAt: "2027-02-01T00:00:00Z" }, { approvedAt: "2026-12-19T00:00:00Z" }, { approvedAt: "2026-11-31T00:00:00Z", expiresAt: "2026-12-19T00:00:00Z" }, { approvedBy: "" }, { identity: { ...exception.identity, package: "*" } }]) {
    assert.throws(() => validatePolicy({ ...policy, exceptions: [{ ...exception, ...change }] }, now));
  }
  assert.throws(() => validatePolicy({ ...policy, minimumSeverity: "moderate" }, now));
  assert.throws(() => validatePolicy({ ...policy, gitleaks: { ...policy.gitleaks, skip: true } }, now));
  assert.throws(() => validatePolicy({ ...policy, exceptions: [{ ...exception, scanner: "gitleaks", identity: { fingerprint: "abc" } }] }, now));
});

test("npm grading includes development dependencies and resolves inherited advisories", async () => {
  const { auditFindings, gradeFindings, loadPolicy } = await api();
  const policy = policyFixture(loadPolicy);
  assert.equal(gradeFindings(auditFindings(audit(), lock), policy).status, "PASS");
  for (const severity of ["low", "moderate", "high", "critical"]) {
    const findings = auditFindings(audit(severity), lock);
    assert.equal(findings[0].identity.version, "1.2.3");
    assert.equal(gradeFindings(findings, policy).status, ["low", "moderate"].includes(severity) ? "PASS" : "FAIL");
  }
  const report = audit("moderate");
  report.vulnerabilities.wrapper = { severity: "moderate", nodes: ["node_modules/wrapper"], via: ["sample"] };
  report.metadata.vulnerabilities.moderate = report.metadata.vulnerabilities.total = 2;
  assert.equal(auditFindings(report, { packages: { ...lock.packages, "node_modules/wrapper": { version: "2.0.0" } } }).length, 2);
});

test("npm grading rejects endpoint errors, invalid counts, missing nodes, and unknown severities", async () => {
  const { auditFindings } = await api();
  for (const report of [{ error: { code: "NETWORK" } }, {}, { ...audit(), auditReportVersion: 1 }, { ...audit(), metadata: { vulnerabilities: counts("high") } }, audit("unknown")]) assert.throws(() => auditFindings(report, lock));
  assert.throws(() => auditFindings(audit("moderate"), { packages: {} }));
  assert.throws(() => auditFindings({ ...audit("low"), metadata: { vulnerabilities: counts("high") } }, lock));
});

test("SARIF resolves CodeQL rules grouped by query pack", async () => {
  const { sarifFindings } = await api();
  const report = sarif("5.0");
  const run = report.runs[0];
  run.tool.extensions = [{ name: "codeql/javascript-queries", rules: run.tool.driver.rules }];
  run.tool.driver.rules = [];
  run.results[0].rule = { id: "test/security", index: 0, toolComponent: { name: "codeql/javascript-queries", index: 0 } };
  assert.equal(sarifFindings(report, "javascript-typescript")[0].severity, "moderate");
});

test("SARIF grading blocks the 7.0 boundary and retains findings outside a PR diff", async () => {
  const { sarifFindings, gradeFindings, loadPolicy } = await api();
  const policy = policyFixture(loadPolicy);
  for (const language of ["javascript-typescript", "actions"]) {
    assert.deepEqual(sarifFindings(sarif(null, language), language), []);
    for (const score of ["3.9", "4.0", "6.9", "7.0", "9.0"]) {
      const findings = sarifFindings(sarif(score, language), language);
      assert.equal(findings[0].identity.file, language === "actions" ? ".github/workflows/example.yml" : "src/Example.vue");
      assert.equal(gradeFindings(findings, policy).status, Number(score) < 7 ? "PASS" : "FAIL");
    }
  }
});

test("empty, wrong-language, missing-query, and partial-extraction reports cannot pass", async () => {
  const { sarifFindings } = await api();
  const empty = sarif(null); empty.runs[0].tool.driver.rules = []; empty.runs[0].tool.extensions = [];
  assert.throws(() => sarifFindings(empty, "javascript-typescript"));
  assert.throws(() => sarifFindings(sarif(null, "actions"), "javascript-typescript"));
  const partial = sarif(null); partial.runs[0].invocations[0].toolExecutionNotifications = [];
  assert.throws(() => sarifFindings(partial, "javascript-typescript"));
  const query = sarif(null); query.runs[0].tool.extensions[0].rules = [];
  assert.throws(() => sarifFindings(query, "javascript-typescript"));
});

test("SARIF rejects missing score, unsuccessful analysis, wrong tool version, and incomplete result structure", async () => {
  const { sarifFindings } = await api();
  const samples = [{}, { version: "2.1.0", runs: [] }];
  for (const change of [r => delete r.tool.driver.rules[0].properties["security-severity"], r => r.invocations[0].executionSuccessful = false, r => r.tool.driver.semanticVersion = "2.27.5", r => delete r.results[0].partialFingerprints, r => r.results[0].ruleId = "unknown", r => r.results[0].suppressions = [{ kind: "inSource" }]]) {
    const sample = sarif("5.0"); change(sample.runs[0]); samples.push(sample);
  }
  for (const sample of samples) assert.throws(() => sarifFindings(sample, "javascript-typescript"));
});

test("exceptions match one finding identity and never waive changed versions or unrelated findings", async () => {
  const { loadPolicy, gradeFindings, validatePolicy, auditFindings, secretFindings, exceptionDigest } = await api();
  const findings = auditFindings(audit("high"), lock);
  const policy = policyFixture(loadPolicy);
  policy.exceptions = [{ scanner: "npm", identity: findings[0].identity, kind: "accepted-risk", reason: "temporary", approvedBy: "human", approvalReference: "task-1", approvedAt: "2026-12-17T00:00:00Z", expiresAt: "2026-12-19T00:00:00Z" }];
  validatePolicy(policy, now);
  assert.equal(gradeFindings(findings, policy).status, "FAIL", "editable approval text cannot authorize an exception");
  assert.equal(gradeFindings(findings, policy, { approvalDigest: exceptionDigest(policy) }).waived, 1);
  assert.equal(gradeFindings([...findings, { ...findings[0], identity: { ...findings[0].identity, version: "1.2.4" } }], policy).status, "FAIL");
  const secrets = secretFindings([{ RuleID: "test", File: "key.txt", StartLine: 1, StartColumn: 1, EndLine: 1, EndColumn: 10, Fingerprint: "commit:key.txt:test:1", Secret: "do-not-export", Match: "do-not-export", Line: "do-not-export" }]);
  assert.equal(gradeFindings(secrets, policy).status, "FAIL");
  assert.equal(JSON.stringify(secrets).includes("do-not-export"), false);
  assert.throws(() => secretFindings([{}]));
});
