import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync, spawnSync } from "node:child_process";
import { parseArgs } from "node:util";
import { pathToFileURL } from "node:url";
import { loadPolicy, auditFindings, secretFindings, sarifFindings, gradeFindings, exceptionDigest } from "./security-policy.mjs";

const hash = value => crypto.createHash("sha256").update(value).digest("hex");
const readJson = file => JSON.parse(fs.readFileSync(file, "utf8"));
const writeJson = (file, value) => fs.writeFileSync(file, JSON.stringify(value, null, 2) + "\n", { encoding: "utf8", flag: "wx", mode: 0o600 });
const inside = (root, file) => { const relative = path.relative(root, file); return relative !== ".." && !relative.startsWith(".." + path.sep) && !path.isAbsolute(relative); };
const textProjection = bytes => bytes.toString("utf8").replace(/\p{Cc}/gu, character => "\t\n\r".includes(character) ? character : "\n");

export function safeEnvironment(source = process.env) {
  const env = Object.fromEntries(Object.entries(source).filter(([key]) => !/^(?:GIT_|GITLEAKS_|NPM_CONFIG_|NODE_OPTIONS$|NODE_PATH$)/i.test(key)));
  // Ignore replacement/graft history and keep native Git output deterministic.
  return { ...env, GIT_CONFIG_NOSYSTEM: "1", GIT_CONFIG_GLOBAL: process.platform === "win32" ? "NUL" : "/dev/null", GIT_TERMINAL_PROMPT: "0", GIT_NO_REPLACE_OBJECTS: "1", GIT_GRAFT_FILE: process.platform === "win32" ? "NUL" : "/dev/null", GIT_CONFIG_COUNT: "1", GIT_CONFIG_KEY_0: "advice.graftFileDeprecated", GIT_CONFIG_VALUE_0: "false" };
}
function git(root, args) {
  return execFileSync("git", ["-c", "core.fsmonitor=false", "-c", "core.hooksPath=", ...args], { cwd: root, env: safeEnvironment(), encoding: "utf8", timeout: 30000, maxBuffer: 8 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] });
}

export function secureDirectory(root, segments) {
  let current = fs.realpathSync(root);
  const boundary = current;
  for (const segment of segments) {
    if (!/^[A-Za-z0-9_.-]+$/.test(segment) || segment === "." || segment === "..") throw new Error("Unsafe security path");
    current = path.join(current, segment);
    const info = fs.lstatSync(current, { throwIfNoEntry: false });
    if (info && (info.isSymbolicLink() || !info.isDirectory())) throw new Error("Unsafe security directory link/path");
    if (!info) fs.mkdirSync(current);
    if (!inside(boundary, fs.realpathSync(current))) throw new Error("Security path escapes workspace");
  }
  return current;
}

function regularFile(root, file) {
  if (!inside(root, file)) throw new Error("Security file escapes workspace");
  const relative = path.relative(root, file);
  let current = root;
  for (const segment of relative.split(path.sep)) {
    current = path.join(current, segment);
    const info = fs.lstatSync(current);
    if (info.isSymbolicLink()) throw new Error("Security file link forbidden");
  }
  if (!fs.statSync(file).isFile()) throw new Error("Security input must be a regular file");
  return file;
}

export function verifyArchive(bytes, expected) {
  if (hash(bytes) !== expected) throw new Error("Scanner archive checksum mismatch");
}

export function saveVerifiedArchive(file, bytes, expected) {
  verifyArchive(bytes, expected);
  const fd = fs.openSync(file, "wx", 0o600);
  try { fs.writeFileSync(fd, bytes); } finally { fs.closeSync(fd); }
}

export function scannerDownloadUrl(platform) {
  // Only these public release artifacts may be requested. Policy file content never enters a URL.
  const files = { "win32-x64": "gitleaks_8.30.1_windows_x64.zip", "linux-x64": "gitleaks_8.30.1_linux_x64.tar.gz", "darwin-x64": "gitleaks_8.30.1_darwin_x64.tar.gz", "darwin-arm64": "gitleaks_8.30.1_darwin_arm64.tar.gz" };
  if (!Object.hasOwn(files, platform)) throw new Error("Unsupported scanner platform");
  return "https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/" + files[platform];
}

function scannerPaths(root, policy) {
  const platform = process.platform + "-" + process.arch;
  const asset = policy.gitleaks.assets[platform];
  if (!asset) throw new Error("Unsupported scanner platform: " + platform);
  const directory = path.join(fs.realpathSync(root), "output", "security-tools", "gitleaks-" + policy.gitleaks.version, platform);
  const archiveName = path.posix.basename(new URL(scannerDownloadUrl(platform)).pathname);
  return { directory, asset, binaryName: process.platform === "win32" ? "gitleaks.exe" : "gitleaks", archive: path.join(directory, archiveName), executable: path.join(directory, process.platform === "win32" ? "gitleaks.exe" : "gitleaks") };
}

export function securityReadiness(root = process.cwd()) {
  const policy = loadPolicy(root);
  if (git(root, ["rev-parse", "--is-shallow-repository"]).trim() !== "false") throw new Error("Full Git history required; shallow repository cannot be scanned");
  const paths = scannerPaths(root, policy);
  if (!fs.existsSync(paths.executable) || !fs.existsSync(paths.archive)) throw new Error("Gitleaks missing; run npm run security:setup");
  regularFile(fs.realpathSync(root), paths.archive);
  regularFile(fs.realpathSync(root), paths.executable);
  verifyArchive(fs.readFileSync(paths.archive), paths.asset.sha256);
  // Derive the expected executable from the pinned archive, never from a mutable cache marker.
  const executableBytes = execFileSync("tar", ["-xOf", paths.archive, paths.binaryName], { maxBuffer: 64 * 1024 * 1024, timeout: 30000, stdio: ["ignore", "pipe", "pipe"] });
  if (hash(executableBytes) !== hash(fs.readFileSync(paths.executable))) throw new Error("Cached scanner executable checksum mismatch");
  const version = execFileSync(paths.executable, ["version"], { encoding: "utf8", timeout: 10000, env: safeEnvironment(), windowsHide: true }).trim();
  if (version !== policy.gitleaks.version) throw new Error("Gitleaks version mismatch");
  return { ...paths, version };
}

export async function setupScanner(root = process.cwd()) {
  const policy = loadPolicy(root);
  const paths = scannerPaths(root, policy);
  secureDirectory(root, ["output", "security-tools", "gitleaks-" + policy.gitleaks.version, process.platform + "-" + process.arch]);
  if (fs.existsSync(paths.archive)) {
    regularFile(fs.realpathSync(root), paths.archive);
    verifyArchive(fs.readFileSync(paths.archive), paths.asset.sha256);
  } else {
    const response = await fetch(scannerDownloadUrl(process.platform + "-" + process.arch), { signal: AbortSignal.timeout(120000) });
    if (!response.ok) throw new Error("Scanner download failed: HTTP " + response.status);
    const bytes = Buffer.from(await response.arrayBuffer());
    saveVerifiedArchive(paths.archive, bytes, paths.asset.sha256);
  }
  if (!fs.existsSync(paths.executable)) {
    execFileSync("tar", ["-xf", paths.archive, "-C", paths.directory, paths.binaryName], { timeout: 30000, stdio: ["ignore", "pipe", "pipe"] });
  }
  return securityReadiness(root);
}

function visibleFiles(root) {
  const tracked = git(root, ["ls-files", "--cached", "-z"]).split("\0").filter(Boolean);
  const other = git(root, ["ls-files", "--others", "--exclude-standard", "-z"]).split("\0").filter(file => file && !file.startsWith("output/"));
  return [...new Set([...tracked, ...other])].sort();
}
function sourceIdentity(root) {
  const digest = crypto.createHash("sha256");
  for (const file of visibleFiles(root)) {
    const absolute = path.join(root, file);
    digest.update(file + "\0");
    if (fs.lstatSync(absolute, { throwIfNoEntry: false })) digest.update(fs.readFileSync(regularFile(root, absolute)));
    else digest.update("DELETED");
  }
  return { commit: git(root, ["rev-parse", "HEAD"]).trim(), filesHash: digest.digest("hex"), policyHash: hash(fs.readFileSync(path.join(root, "security-policy.json"))) };
}
function runDirectory(root) {
  return secureDirectory(root, ["output", "security", crypto.randomUUID()]);
}

export function scanSecrets({ root = process.cwd(), directory = runDirectory(root), scanner = securityReadiness(root), mode = "working" } = {}) {
  root = fs.realpathSync(root);
  if (!["working", "index", "history"].includes(mode)) throw new Error("Unknown secret scan mode");
  const relative = path.relative(root, directory);
  if (!inside(path.join(root, "output", "security"), directory)) throw new Error("Secret report path must stay under output/security");
  secureDirectory(root, relative.split(path.sep));
  const config = path.join(directory, mode + ".toml"), ignore = path.join(directory, mode + ".ignore");
  fs.writeFileSync(config, 'title = "Portfolio default detection; no inline waivers"\n[extend]\nuseDefault = true\n', { encoding: "utf8", flag: "wx" });
  fs.writeFileSync(ignore, "", { encoding: "utf8", flag: "wx" });
  let target = root;
  const historicalPaths = new Map();
  const exportedFiles = new Map();
  const raw = path.join(directory, mode + "-raw.json");
  if (fs.lstatSync(raw, { throwIfNoEntry: false })) throw new Error("Secret scan requires fresh result path");
  try {
    {
      const tree = path.join(directory, "tree");
      fs.mkdirSync(tree, { mode: 0o700 }); // Fresh export only. Never follow an existing tree/link.
      target = tree;
      const exportFile = (file, bytes) => {
        const destination = path.join(target, "source", file);
        if (!inside(path.join(target, "source"), destination)) throw new Error("Unsafe source/index path");
        fs.mkdirSync(path.dirname(destination), { recursive: true });
        fs.writeFileSync(destination, bytes, { flag: "wx", mode: 0o600 });
        const metadata = { file: file.split(path.sep).join("/"), hash: hash(bytes) };
        exportedFiles.set(path.relative(target, destination).split(path.sep).join("/"), metadata);
        const projection = "projections/" + crypto.randomUUID() + ".txt";
        fs.mkdirSync(path.join(target, "projections"), { recursive: true });
        fs.writeFileSync(path.join(target, projection), textProjection(bytes), { encoding: "utf8", flag: "wx", mode: 0o600 });
        exportedFiles.set(projection, { ...metadata, projection: "UTF-8 text; controls replaced with newlines" });
      };
      if (mode === "history") {
        // Scan reachable blobs, not patches: binary attributes, NUL bytes and replacement refs must not hide text secrets.
        const objects = git(root, ["-c", "core.quotepath=false", "rev-list", "--objects", "--all"]).trim().split("\n").filter(Boolean);
        const ids = objects.map(record => {
          const match = record.match(/^([a-f0-9]{40,64})(?: (.*))?$/);
          if (!match) throw new Error("Malformed Git history object list");
          historicalPaths.set(match[1], match[2] || match[1]);
          return match[1];
        });
        const types = execFileSync("git", ["cat-file", "--batch-check=%(objectname) %(objecttype)"], { cwd: root, env: safeEnvironment(), encoding: "utf8", input: ids.join("\n") + "\n", timeout: 30000, maxBuffer: 8 * 1024 * 1024, stdio: ["pipe", "pipe", "pipe"] }).trim().split("\n");
        if (types.length !== ids.length) throw new Error("Incomplete Git history object report");
        for (const [index, record] of types.entries()) {
          const match = record.match(/^([a-f0-9]{40,64}) (blob|tree|commit|tag)$/);
          if (!match || match[1] !== ids[index]) throw new Error("Malformed Git history object report");
          if (match[2] !== "blob") continue;
          const bytes = execFileSync("git", ["cat-file", "blob", match[1]], { cwd: root, env: safeEnvironment(), timeout: 30000, maxBuffer: 128 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] });
          // Preserve readable UTF-8/ASCII secrets in binary blobs. Compressed/encrypted payloads are not decoded.
          fs.writeFileSync(path.join(target, match[1] + ".txt"), textProjection(bytes), { encoding: "utf8", flag: "wx", mode: 0o600 });
        }
      } else if (mode === "index") {
        for (const record of git(root, ["ls-files", "--stage", "-z"]).split("\0").filter(Boolean)) {
          const match = record.match(/^(\d+) ([a-f0-9]{40,64}) (\d)\t([\s\S]+)$/);
          if (!match || match[3] !== "0" || match[1] === "160000") throw new Error("Unmerged/submodule index requires its own security checks");
          const bytes = execFileSync("git", ["cat-file", "blob", match[2]], { cwd: root, env: safeEnvironment(), timeout: 30000, maxBuffer: 128 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] });
          exportFile(match[4], bytes);
        }
      } else {
        for (const file of visibleFiles(root)) {
          const source = path.join(root, file);
          let descriptor;
          try {
            regularFile(root, source);
            descriptor = fs.openSync(source, fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0));
          } catch (error) {
            if (error.code === "ENOENT") continue; // A tracked deletion has no working bytes; index/history still scan it.
            throw error;
          }
          try {
            const info = fs.fstatSync(descriptor);
            if (!info.isFile() || info.size > 128 * 1024 * 1024) throw new Error("Secret input exceeds verified scan size/type");
            const bytes = fs.readFileSync(descriptor);
            if (bytes.length !== info.size) throw new Error("Secret input changed during export");
            exportFile(file, bytes);
          } finally { fs.closeSync(descriptor); }
        }
      }
    }
    const args = ["dir", target, "--config", config, "--gitleaks-ignore-path", ignore, "--ignore-gitleaks-allow", "--redact=100", "--no-banner", "--no-color", "--log-level=error", "--report-format=json", "--report-path", raw, "--timeout=120"];
    const result = spawnSync(scanner.executable, args, { cwd: root, env: safeEnvironment(), encoding: "utf8", timeout: 130000, maxBuffer: 2 * 1024 * 1024, windowsHide: true });
    if (result.error || ![0, 1].includes(result.status) || !fs.existsSync(raw)) throw new Error("Secret scan did not complete (details withheld to protect credentials)");
    const findings = secretFindings(readJson(regularFile(root, raw)));
    if ((findings.length > 0) !== (result.status === 1)) throw new Error("Inconsistent secret scan status/report");
    const normalized = findings.map(finding => {
      let file = path.resolve(root, finding.file);
      if (!inside(target, file)) file = path.resolve(target, finding.file);
      regularFile(target, file);
      const relativeFile = path.relative(target, file).split(path.sep).join("/");
      if (mode === "history") {
        const object = relativeFile.replace(/\.txt$/, "");
        if (!historicalPaths.has(object)) throw new Error("Unknown historical blob in scanner report");
        return { ...finding, file: historicalPaths.get(object), identity: { fingerprint: [mode, object, finding.rule, finding.line, finding.column, finding.endLine, finding.endColumn].join(":") }, mode, object, projection: "UTF-8 text; controls replaced with newlines" };
      }
      const original = exportedFiles.get(relativeFile);
      if (!original) throw new Error("Unknown source/index file in scanner report");
      return { ...finding, file: original.file, identity: { fingerprint: [mode, original.file, original.hash, finding.rule, finding.line, finding.column, finding.endLine, finding.endColumn].join(":") }, mode, ...(original.projection ? { projection: original.projection } : {}) };
    });
    return [...new Map(normalized.map(finding => [finding.identity.fingerprint, finding])).values()];
  } finally {
    try {
      if (fs.lstatSync(raw, { throwIfNoEntry: false })) fs.unlinkSync(regularFile(root, raw));
    } finally {
      // The export may contain credentials. Only delete this owned directory after verifying its resolved boundary.
      if (target !== root && inside(directory, fs.realpathSync(target)) && path.basename(target) === "tree") fs.rmSync(target, { recursive: true, force: true });
    }
  }
}

export function runLocalSecurity(root = process.cwd()) {
  root = fs.realpathSync(root);
  const policy = loadPolicy(root), scanner = securityReadiness(root), directory = runDirectory(root);
  const source = sourceIdentity(root);
  const initialIndex = hash(git(root, ["ls-files", "--stage", "-z"]));
  const checks = [], findings = [];
  const check = (name, action) => {
    try { findings.push(...action()); checks.push({ name, status: "PASS" }); }
    catch { checks.push({ name, status: "NOT VERIFIED", detail: "Required scanner failed or returned an incomplete/unclassified report. Raw output withheld." }); }
  };
  check("npm audit", () => {
    const nodeDir = path.dirname(process.execPath);
    const cli = process.env.npm_execpath || [path.join(nodeDir, "node_modules/npm/bin/npm-cli.js"), path.resolve(nodeDir, "../lib/node_modules/npm/bin/npm-cli.js")].find(file => fs.existsSync(file));
    if (!cli) throw new Error("npm CLI missing");
    const result = spawnSync(process.execPath, ["--use-system-ca", cli, "audit", "--json", "--package-lock-only", "--audit-level=high", "--include=dev", "--include=optional", "--include=peer", "--ignore-scripts", "--registry=https://registry.npmjs.org"], { cwd: root, env: safeEnvironment(), encoding: "utf8", timeout: 120000, maxBuffer: 8 * 1024 * 1024, windowsHide: true });
    if (result.error || ![0, 1].includes(result.status)) throw new Error("Dependency audit incomplete");
    return auditFindings(JSON.parse(result.stdout), readJson(path.join(root, "package-lock.json")));
  });
  for (const mode of ["working", "index", "history"]) check("Gitleaks " + mode, () => scanSecrets({ root, directory, scanner, mode }));
  const result = { ...gradeFindings(findings, policy, { approvalDigest: process.env.PORTFOLIO_SECURITY_APPROVED_EXCEPTIONS_SHA256 }), checks, source, node: process.version, gitleaks: scanner.version, at: new Date().toISOString(), codeql: "NOT VERIFIED locally; required separately in CI" };
  if (checks.some(check => check.status !== "PASS") || initialIndex !== hash(git(root, ["ls-files", "--stage", "-z"])) || JSON.stringify(source) !== JSON.stringify(sourceIdentity(root))) result.status = "NOT VERIFIED";
  writeJson(path.join(directory, "summary.json"), result);
  return { ...result, report: path.relative(root, path.join(directory, "summary.json")) };
}

export function prepareCodeql(root, language) {
  if (!["javascript-typescript", "actions"].includes(language)) throw new Error("Unknown CodeQL language");
  const directory = secureDirectory(root, ["output", "security", "codeql-" + language]);
  if (fs.readdirSync(directory).length) throw new Error("CodeQL requires a fresh report directory");
  const expectedFiles = visibleFiles(root).filter(file => !/^(?:output|node_modules|dist|dist-ssr|coverage)\//.test(file) && (language === "actions" ? /^(?:\.github\/workflows\/.*\.ya?ml)$|(?:^|\/)action\.ya?ml$/.test(file) : /\.(?:[cm]?js|jsx|tsx?|vue|html?)$/.test(file)));
  writeJson(path.join(directory, "run.json"), { language, expectedFiles, source: sourceIdentity(root), startedAt: Date.now() });
  return directory;
}

export function gradeCodeqlDirectory(root, directory, language) {
  root = fs.realpathSync(root); directory = path.resolve(directory);
  if (!["javascript-typescript", "actions"].includes(language) || !inside(path.join(root, "output", "security"), directory)) throw new Error("Invalid CodeQL language/report path");
  secureDirectory(root, path.relative(root, directory).split(path.sep));
  const policy = loadPolicy(root);
  const metadata = readJson(regularFile(root, path.join(directory, "run.json")));
  if (metadata.language !== language || JSON.stringify(metadata.source) !== JSON.stringify(sourceIdentity(root))) throw new Error("CodeQL source/policy changed since preparation");
  const sarif = regularFile(root, path.join(directory, "reports", language === "actions" ? "actions.sarif" : "javascript.sarif"));
  if (fs.statSync(sarif).mtimeMs < metadata.startedAt) throw new Error("Stale CodeQL report");
  const findings = sarifFindings(readJson(sarif), language, { expectedFiles: metadata.expectedFiles, queryDigest: policy.codeql.queryDigests[language] });
  const result = { ...gradeFindings(findings, policy, { approvalDigest: process.env.PORTFOLIO_SECURITY_APPROVED_EXCEPTIONS_SHA256 }), source: metadata.source, language, codeql: policy.codeql.bundleVersion, at: new Date().toISOString() };
  writeJson(path.join(directory, "summary.json"), result);
  return result;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try {
    const command = process.argv[2];
    const { values, positionals } = parseArgs({ args: process.argv.slice(3), allowPositionals: true, options: { language: { type: "string" } } });
    const root = process.cwd();
    let result;
    if (command === "setup" && !positionals.length && !values.language) result = { status: "PASS", scanner: (await setupScanner(root)).version };
    else if (command === "scan" && !positionals.length && !values.language) result = runLocalSecurity(root);
    else if (command === "prepare-codeql" && !positionals.length && values.language) result = { directory: prepareCodeql(root, values.language) };
    else if (command === "codeql" && positionals.length === 1 && values.language) result = gradeCodeqlDirectory(root, positionals[0], values.language);
    else if (command === "exception-digest" && !positionals.length && !values.language) result = { digest: exceptionDigest(loadPolicy(root)), authority: "Proposal only. A human must approve and set the independent repository variable/operator environment." };
    else throw new Error("Invalid security command/options");
    console.log(JSON.stringify(result, null, 2));
    process.exitCode = result.status && result.status !== "PASS" ? 1 : 0;
  } catch (error) {
    console.error("Security check NOT VERIFIED: " + error.message);
    process.exitCode = 2;
  }
}
