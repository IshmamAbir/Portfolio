import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ranks = { info: 0, low: 1, moderate: 2, high: 3, critical: 4 };
const identityKeys = { npm: ["advisory", "package", "version"], gitleaks: ["fingerprint"], codeql: ["rule", "file", "fingerprint"] };
const requireValue = (condition, message) => { if (!condition) throw new Error(message); };
const object = value => value !== null && typeof value === "object" && !Array.isArray(value);
const text = value => typeof value === "string" && value.trim().length > 0 && value.length <= 4096;
const exactKeys = (value, keys) => object(value) && Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));
const identity = (scanner, value) => {
  requireValue(exactKeys(value, identityKeys[scanner]) && Object.values(value).every(part => text(part) && !/[*?]/.test(part)), "Invalid exact finding identity");
  return JSON.stringify(identityKeys[scanner].map(key => value[key]));
};
const timestamp = value => typeof value === "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{3})?Z$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString() === (value.includes(".") ? value : value.replace("Z", ".000Z"));

export function validatePolicy(policy, now = Date.now()) {
  requireValue(exactKeys(policy, ["schemaVersion", "minimumSeverity", "gitleaks", "codeql", "exceptions"]) && policy.schemaVersion === 1 && policy.minimumSeverity === "high", "Invalid security policy or blocking threshold");
  requireValue(exactKeys(policy.gitleaks, ["version", "assets"]) && policy.gitleaks.version === "8.30.1" && object(policy.gitleaks.assets), "Unexpected Gitleaks pin");
  const platforms = { "win32-x64": "windows_x64.zip", "linux-x64": "linux_x64.tar.gz", "darwin-x64": "darwin_x64.tar.gz", "darwin-arm64": "darwin_arm64.tar.gz" };
  requireValue(exactKeys(policy.gitleaks.assets, Object.keys(platforms)), "Missing scanner platform pins");
  for (const [platform, suffix] of Object.entries(platforms)) {
    const asset = policy.gitleaks.assets[platform];
    requireValue(exactKeys(asset, ["file", "sha256"]) && asset.file === "gitleaks_8.30.1_" + suffix && /^[a-f0-9]{64}$/.test(asset.sha256), "Invalid scanner archive/checksum pin");
  }
  requireValue(exactKeys(policy.codeql, ["actionVersion", "actionSha", "bundleVersion", "queryDigests"]) && policy.codeql.actionVersion === "4.39.5" && policy.codeql.actionSha === "915412ff23e8b7659517e607487dbeae018f2934" && policy.codeql.bundleVersion === "2.27.6", "Unexpected CodeQL pin");
  requireValue(exactKeys(policy.codeql.queryDigests, ["javascript-typescript", "actions"]) && policy.codeql.queryDigests["javascript-typescript"] === "746e972dc0a565be2c00ed31a6c6ad3e14429d65bcb7a3351f4e58ee2c618ca5" && policy.codeql.queryDigests.actions === "f9be32bb7c86e682365578cc77c47480c58c26d301a1d336526131c49944c229", "Unexpected CodeQL query-suite pin");
  requireValue(Array.isArray(policy.exceptions), "Invalid security exceptions");
  const seen = new Set();
  for (const exception of policy.exceptions) {
    requireValue(exactKeys(exception, ["scanner", "identity", "kind", "reason", "approvedBy", "approvalReference", "approvedAt", "expiresAt"]) && Object.hasOwn(identityKeys, exception.scanner), "Invalid security exception");
    const key = exception.scanner + identity(exception.scanner, exception.identity);
    requireValue(!seen.has(key), "Duplicate security exception"); seen.add(key);
    requireValue(["false-positive", "accepted-risk", "revoked-secret"].includes(exception.kind), "Invalid exception kind");
    requireValue(exception.scanner !== "gitleaks" || ["false-positive", "revoked-secret"].includes(exception.kind), "Active secrets cannot be waived");
    requireValue([exception.reason, exception.approvedBy, exception.approvalReference].every(text), "Exception needs human approval reference and reason/evidence");
    requireValue(timestamp(exception.approvedAt) && timestamp(exception.expiresAt), "Exception timestamps must be UTC");
    const start = Date.parse(exception.approvedAt), end = Date.parse(exception.expiresAt);
    requireValue(start <= now && end > now && end > start && end - start <= 30 * 86400000, "Expired, future, or overlong exception");
  }
  return policy;
}

export function loadPolicy(root = process.cwd(), now = Date.now()) {
  return validatePolicy(JSON.parse(fs.readFileSync(path.join(root, "security-policy.json"), "utf8")), now);
}

export function auditFindings(report, lock) {
  requireValue(report?.auditReportVersion === 2 && !report.error && object(report.vulnerabilities), "Dependency audit missing or incomplete");
  const counts = report.metadata?.vulnerabilities;
  requireValue(object(counts) && [...Object.keys(ranks), "total"].every(key => Number.isSafeInteger(counts[key]) && counts[key] >= 0), "Invalid dependency audit counts");
  requireValue(Object.keys(ranks).reduce((sum, key) => sum + counts[key], 0) === counts.total && Object.keys(report.vulnerabilities).length === counts.total, "Incomplete dependency findings");
  for (const severity of Object.keys(ranks)) requireValue(Object.values(report.vulnerabilities).filter(item => item.severity === severity).length === counts[severity], "Inconsistent dependency severity counts");
  const advisories = (name, visited = new Set()) => {
    requireValue(!visited.has(name), "Cyclic dependency advisory without classification");
    const value = report.vulnerabilities[name];
    requireValue(value && Array.isArray(value.via) && value.via.length && Object.hasOwn(ranks, value.severity), "Unknown dependency severity/advisory");
    const next = new Set([...visited, name]);
    return value.via.flatMap(via => {
      if (typeof via === "string") return advisories(via, next);
      requireValue(object(via) && Number.isSafeInteger(via.source) && Object.hasOwn(ranks, via.severity), "Unclassified dependency advisory");
      return [via];
    });
  };
  const findings = new Map();
  for (const [name, value] of Object.entries(report.vulnerabilities)) {
    requireValue(Array.isArray(value.nodes) && value.nodes.length, "Dependency locations missing");
    for (const node of value.nodes) {
      const version = lock?.packages?.[node]?.version;
      requireValue(text(version), "Vulnerable dependency absent from lockfile");
      for (const advisory of advisories(name)) {
        const severity = ranks[value.severity] >= ranks[advisory.severity] ? value.severity : advisory.severity;
        const finding = { scanner: "npm", identity: { advisory: String(advisory.source), package: name, version }, severity };
        findings.set(identity("npm", finding.identity), finding);
      }
    }
  }
  return [...findings.values()];
}

export function secretFindings(report) {
  requireValue(Array.isArray(report), "Secret scan missing or incomplete");
  return report.map(item => {
    requireValue(text(item.RuleID) && text(item.File) && text(item.Fingerprint) && Number.isSafeInteger(item.StartLine) && item.StartLine > 0, "Malformed secret finding");
    requireValue([item.StartColumn, item.EndLine, item.EndColumn].every(value => Number.isSafeInteger(value) && value > 0) && item.EndLine >= item.StartLine && (item.EndLine > item.StartLine || item.EndColumn >= item.StartColumn), "Secret match position missing or invalid");
    // Deliberate whitelist: never retain Secret, Match, Line, Message, or commit message.
    return { scanner: "gitleaks", identity: { fingerprint: [item.Fingerprint, item.StartColumn, item.EndLine, item.EndColumn].join(":") }, severity: "critical", rule: item.RuleID, file: item.File, line: item.StartLine, column: item.StartColumn, endLine: item.EndLine, endColumn: item.EndColumn };
  });
}

export function sarifFindings(report, language, { expectedFiles, queryDigest } = {}) {
  requireValue(["javascript-typescript", "actions"].includes(language) && report?.version === "2.1.0" && Array.isArray(report.runs) && report.runs.length > 0, "Missing CodeQL language/report");
  requireValue(Array.isArray(expectedFiles) && expectedFiles.length > 0 && expectedFiles.every(text) && /^[a-f0-9]{64}$/.test(queryDigest || ""), "CodeQL expected scope/query proof missing");
  const findings = [];
  for (const run of report.runs) {
    const driver = run.tool?.driver;
    requireValue(driver?.name === "CodeQL" && driver.semanticVersion === "2.27.6" && Array.isArray(driver.rules) && Array.isArray(run.results), "Unexpected or incomplete CodeQL report");
    requireValue(Array.isArray(run.invocations) && run.invocations.length > 0 && run.invocations.every(item => item.executionSuccessful === true && !(item.toolExecutionNotifications || []).some(note => note.level === "error")), "CodeQL analysis did not complete successfully");
    const packName = "codeql/" + (language === "actions" ? "actions" : "javascript") + "-queries";
    const pack = run.tool.extensions?.find(item => item.name === packName);
    requireValue(Array.isArray(pack?.rules) && pack.rules.length > 0, "Expected CodeQL language query pack missing");
    const digest = crypto.createHash("sha256").update(JSON.stringify(pack.rules.map(item => item.id).sort())).digest("hex");
    requireValue(digest === queryDigest, "Incomplete or unexpected CodeQL query suite");
    const success = (language === "actions" ? "actions" : "js") + "/diagnostics/successfully-extracted-files";
    const covered = new Set(run.invocations.flatMap(item => item.toolExecutionNotifications || []).filter(item => item.descriptor?.id === success).flatMap(item => item.locations || []).map(item => {
      const location = item.physicalLocation?.artifactLocation;
      return decodeURIComponent(location?.uri || run.artifacts?.[location?.index]?.location?.uri || "").replaceAll("\\", "/");
    }));
    requireValue(expectedFiles.every(file => covered.has(file)), "CodeQL extraction coverage incomplete");
    requireValue(!run.properties?.incrementalMode || run.properties.incrementalMode === "none", "Incremental CodeQL report cannot prove complete coverage");
    for (const result of run.results) {
      const component = result.rule?.toolComponent;
      const extension = component && run.tool.extensions?.[component.index];
      if (component) requireValue(extension && (!component.name || extension.name === component.name), "Unknown CodeQL query pack");
      const rules = component ? extension.rules : driver.rules;
      const ruleId = result.ruleId || result.rule?.id;
      const rule = rules?.find(item => item.id === ruleId);
      const raw = rule?.properties?.["security-severity"];
      requireValue((typeof raw === "string" && /^\d+(?:\.\d+)?$/.test(raw)) || typeof raw === "number", "CodeQL finding has no security classification");
      const score = Number(raw);
      requireValue(Number.isFinite(score) && score >= 0 && score <= 10, "Invalid CodeQL security score");
      requireValue(!result.suppressions?.length, "Unapproved inline CodeQL suppression");
      requireValue(result.kind === undefined || result.kind === "fail", "Unexpected CodeQL result kind");
      const location = result.locations?.[0]?.physicalLocation;
      const file = location?.artifactLocation?.uri;
      const fingerprint = result.partialFingerprints?.primaryLocationLineHash;
      requireValue(text(file) && text(fingerprint) && Number.isSafeInteger(location.region?.startLine) && location.region.startLine > 0, "CodeQL finding identity/location missing");
      findings.push({ scanner: "codeql", identity: { rule: ruleId, file, fingerprint }, severity: score >= 9 ? "critical" : score >= 7 ? "high" : score >= 4 ? "moderate" : "low", score, line: location.region.startLine });
    }
  }
  return findings;
}

export function exceptionDigest(policy) {
  return crypto.createHash("sha256").update(JSON.stringify(policy.exceptions)).digest("hex");
}

export function gradeFindings(findings, policy, { approvalDigest = "" } = {}) {
  const authorized = policy.exceptions.length > 0 && approvalDigest === exceptionDigest(policy);
  let waived = 0;
  const results = findings.map(finding => {
    requireValue(Object.hasOwn(identityKeys, finding.scanner) && Object.hasOwn(ranks, finding.severity), "Unclassified security finding");
    const match = policy.exceptions.find(exception => exception.scanner === finding.scanner && identity(exception.scanner, exception.identity) === identity(finding.scanner, finding.identity));
    const approved = match && authorized;
    if (approved) waived++;
    return { ...finding, disposition: approved ? "EXCEPTED" : ranks[finding.severity] >= ranks.high ? "BLOCK" : "WARNING", ...(match ? { exception: { approval: approved ? "DIGEST MATCHED" : "INDEPENDENT APPROVAL REQUIRED", digest: exceptionDigest(policy), expiresAt: match.expiresAt } } : {}) };
  });
  return { status: results.some(item => item.disposition === "BLOCK") ? "FAIL" : "PASS", waived, findings: results, approvalLimit: "Exception text alone never authorizes a waiver. CI requires the independently configured SECURITY_APPROVED_EXCEPTIONS_SHA256 repository variable; host/operator approval is required locally." };
}
