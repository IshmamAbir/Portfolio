import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { sarifFindings, loadPolicy } from "../../scripts/security-policy.mjs";
import { secureDirectory } from "../../scripts/security.mjs";

const language = process.env.PORTFOLIO_CODEQL_LANGUAGE;
const executable = process.env.PORTFOLIO_CODEQL_CLI;
assert.ok(["javascript-typescript", "actions"].includes(language) && executable, "Set the explicit CodeQL language and CLI path");

test("real CodeQL distinguishes unsafe Vue/Actions fixtures from safe counterparts: " + language, () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-codeql-"));
  const source = path.join(root, "source");
  fs.mkdirSync(source);
  const reportDirectory = secureDirectory(process.cwd(), ["output", "security", "smoke-" + language]);
  const fd = fs.openSync(path.join(root, "codeql.log"), "w");
  const run = args => {
    const result = spawnSync(executable, args, { stdio: ["ignore", fd, fd], timeout: 240000, windowsHide: true });
    assert.equal(result.error?.message, undefined, "CodeQL launch failed");
    assert.equal(result.status, 0, fs.readFileSync(path.join(root, "codeql.log"), "utf8").slice(-4000));
  };
  try {
    const version = spawnSync(executable, ["version", "--format=json"], { encoding: "utf8", timeout: 30000, windowsHide: true });
    assert.equal(version.status, 0);
    assert.equal(JSON.parse(version.stdout).version, loadPolicy().codeql.bundleVersion);
    if (language === "javascript-typescript") {
      fs.writeFileSync(path.join(source, "Unsafe.vue"), '<template><div v-html="value"></div></template>\n<script>export default {data(){return {value:window.location.hash}}};</script>\n', "utf8");
      fs.writeFileSync(path.join(source, "Safe.vue"), '<template><p>{{ value }}</p></template>\n<script>export default {data(){return {value:window.location.hash}}};</script>\n', "utf8");
      fs.writeFileSync(path.join(source, "Unsafe.js"), "// codeql[js/xss]\ndocument.body.innerHTML = window.location.hash; // lgtm[js/xss]\n", "utf8");
      fs.writeFileSync(path.join(source, "Safe.js"), "document.body.textContent = window.location.hash;\n", "utf8");
    } else {
      const workflows = path.join(source, ".github", "workflows"); fs.mkdirSync(workflows, { recursive: true });
      const prefix = "name: fixture\non: pull_request\npermissions:\n  contents: read\njobs:\n  example:\n    runs-on: ubuntu-latest\n    steps:\n";
      fs.writeFileSync(path.join(workflows, "Unsafe.yml"), prefix + '      - run: echo "${' + '{ github.event.pull_request.title }}"\n', "utf8");
      fs.writeFileSync(path.join(workflows, "Safe.yml"), prefix + "      - env:\n          TITLE: ${" + "{ github.event.pull_request.title }}\n        run: printf '%s\\n' \"$TITLE\"\n", "utf8");
    }
    const database = path.join(root, "database"), sarif = path.join(root, "results.sarif");
    const identifier = language === "actions" ? "actions" : "javascript";
    run(["database", "create", database, "--language=" + identifier, "--source-root=" + source, "--build-mode=none", "--threads=2", "--ram=2048"]);
    run(["database", "analyze", database, "codeql/" + identifier + "-queries:codeql-suites/" + identifier + "-security-extended.qls", "--format=sarif-latest", "--output=" + sarif, "--sarif-group-rules-by-pack", "--no-sarif-add-snippets", "--no-sarif-add-file-contents", "--threads=2", "--ram=2048"]);
    const expectedFiles = language === "actions" ? [".github/workflows/Unsafe.yml", ".github/workflows/Safe.yml"] : ["Unsafe.vue", "Safe.vue", "Unsafe.js", "Safe.js"];
    const report = JSON.parse(fs.readFileSync(sarif, "utf8"));
    const proof = { expectedFiles, queryDigest: loadPolicy().codeql.queryDigests[language] };
    if (language === "javascript-typescript") {
      assert.ok(report.runs.some(run => run.results.some(result => result.locations?.[0]?.physicalLocation?.artifactLocation?.uri === "Unsafe.js")), "Inline suppression comments hid the unsafe JavaScript fixture");
    }
    // Some suites emit in-source suppression annotations. They must fail grading, never hide results.
    if (report.runs.some(run => run.results.some(result => result.suppressions?.length))) {
      assert.throws(() => sarifFindings(report, language, proof), /suppression/);
      for (const run of report.runs) for (const result of run.results) delete result.suppressions;
    }
    const findings = sarifFindings(report, language, proof);
    assert.ok(findings.some(finding => finding.identity.file.endsWith(language === "actions" ? "Unsafe.yml" : "Unsafe.vue") && finding.score >= 4), "Expected the unsafe Vue/Actions boundary to be detected");
    assert.equal(findings.some(finding => /Safe\.(?:vue|js|yml)$/.test(finding.identity.file)), false, "Safe counterexample was flagged");
    fs.writeFileSync(path.join(reportDirectory, "summary.json"), JSON.stringify({ status: "PASS", language, codeql: "2.27.6", findings }, null, 2) + "\n", "utf8");
  } finally {
    fs.closeSync(fd);
    // This exact mkdtemp directory is owned by the test. Never recurse outside it.
    assert.equal(path.dirname(root), fs.realpathSync(os.tmpdir()));
    assert.ok(path.basename(root).startsWith("portfolio-codeql-"));
    fs.rmSync(root, { recursive: true, force: true });
  }
});
