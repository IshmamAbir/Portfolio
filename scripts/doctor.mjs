import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { parseArgs } from "node:util";
import { pathToFileURL } from "node:url";
import { securityReadiness } from "./security.mjs";

const readJson = file => JSON.parse(fs.readFileSync(file, "utf8"));

export function inspectEnvironment({ root = process.cwd(), bootstrap = false, browser = false, security = false } = {}) {
  const rows = [];
  const check = (name, action) => {
    try { rows.push({ name, status: "PASS", detail: action() }); }
    catch (error) { rows.push({ name, status: "FAIL", detail: error.message }); }
  };
  const manifest = readJson(path.join(root, "package.json"));
  check("Node", () => {
    const expected = fs.readFileSync(path.join(root, ".node-version"), "utf8").trim();
    if (process.versions.node !== expected) throw new Error(`expected ${expected}; found ${process.versions.node} at ${process.execPath}`);
    return `${process.execPath} (${expected})`;
  });
  check("npm", () => {
    if (!/^npm@\d+\.\d+\.\d+$/.test(manifest.packageManager || "")) throw new Error("packageManager must pin npm@MAJOR.MINOR.PATCH");
    const cli = process.env.npm_execpath || path.join(path.dirname(process.execPath), "node_modules/npm/bin/npm-cli.js");
    const actual = execFileSync(process.execPath, [cli, "--version"], { encoding: "utf8", timeout: 10000 }).trim();
    const expected = manifest.packageManager.slice(4);
    if (actual !== expected) throw new Error(`expected ${expected}; found ${actual}; install the pinned npm version`);
    return `${cli} (${actual})`;
  });
  check("Git", () => execFileSync("git", ["--version"], { encoding: "utf8", timeout: 10000 }).trim());
  if (security) check("Security", () => {
    const result = securityReadiness(root);
    return `Gitleaks ${result.version}: ${result.executable}; full history; archive/executable checksums verified`;
  });
  try {
    const branch = execFileSync("git", ["branch", "--show-current"], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    const state = execFileSync("git", ["status", "--short"], { cwd: root, encoding: "utf8" }).trim();
    rows.push({ name: "Workspace", status: "INFO", detail: `${branch || "detached HEAD"}; ${state ? "changes present; preserve existing work" : "clean"}` });
  } catch { rows.push({ name: "Workspace", status: "INFO", detail: "not a Git workspace" }); }
  if (!bootstrap) {
    const lock = readJson(path.join(root, "package-lock.json"));
    for (const name of Object.keys({ ...manifest.dependencies, ...manifest.devDependencies })) {
      check(name, () => {
        const expected = lock.packages?.[`node_modules/${name}`]?.version;
        if (!expected) throw new Error("missing from lockfile");
        let installed;
        try { installed = readJson(path.join(root, "node_modules", name, "package.json")).version; }
        catch { throw new Error(`missing; run npm ci (expected ${expected})`); }
        if (installed !== expected) throw new Error(`expected ${expected}; found ${installed}; run npm ci`);
        return installed;
      });
    }
    try {
      const require = createRequire(path.join(root, "package.json"));
      const executable = require("@playwright/test").chromium.executablePath();
      if (!fs.existsSync(executable)) throw new Error("browser executable missing");
      rows.push({ name: "Chromium", status: browser ? "PASS" : "INFO", detail: executable });
    } catch {
      rows.push({ name: "Chromium", status: browser ? "FAIL" : "INFO", detail: "not installed; run npm exec --no -- playwright install chromium" });
    }
  }
  return rows;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try {
    const { values } = parseArgs({ options: { bootstrap: { type: "boolean" }, browser: { type: "boolean" }, security: { type: "boolean" } } });
    if (values.bootstrap && values.browser) throw new Error("invalid options");
    const rows = inspectEnvironment(values);
    for (const row of rows) console.log(`[${row.status}] ${row.name}: ${row.detail}`);
    process.exitCode = rows.some(row => row.status === "FAIL") ? 1 : 0;
  } catch (error) {
    console.error(`${error.message}\nUsage: npm run doctor -- [--bootstrap | --browser] [--security]`);
    process.exitCode = 1;
  }
}
