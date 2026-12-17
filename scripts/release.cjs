/**
 * Release preparation helper. Run from the repository root; no dependencies needed.
 *
 * node scripts/release.cjs
 *   Checks that package.json.version, package-lock.json.version, and the lockfile's
 *   root package version all exist and match. Exits with an error on a mismatch.
 *
 * node scripts/release.cjs --write-marker
 *   Performs the same check, then writes UTF-8 dist/release.json containing the
 *   version and full commit SHA. Uses GITHUB_SHA in Actions (the tested merge SHA
 *   for pull requests), or local git HEAD when GITHUB_SHA is unset. Rejects an
 *   invalid SHA. Run after building, before archiving and deploying the same dist/.
 *
 * Does not bump versions, create tags, publish releases, or deploy the website.
 * A local marker identifies HEAD; it does not certify uncommitted build contents.
 */
const fs = require("node:fs");
const { execFileSync } = require("node:child_process");

const manifest = JSON.parse(fs.readFileSync("package.json", "utf8"));
const lock = JSON.parse(fs.readFileSync("package-lock.json", "utf8"));
const version = manifest.version;
if (typeof version !== "string" || !version || lock.version !== version || lock.packages?.[""]?.version !== version) {
  throw new Error("Manifest versions must exist and match in package.json and both package-lock.json version fields.");
}

const mode = process.argv[2];
if (mode !== undefined && mode !== "--write-marker") {
  throw new Error("Usage: node scripts/release.cjs [--write-marker]");
}

if (mode === "--write-marker") {
  // Actions checks out GITHUB_SHA (the tested merge commit for pull requests).
  const commit = process.env.GITHUB_SHA ?? execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  if (!/^[0-9a-f]{40}$/.test(commit)) {
    throw new Error("Release commit must be a full 40-character Git SHA.");
  }
  fs.writeFileSync("dist/release.json", `${JSON.stringify({ version, commit }, null, 2)}\n`, "utf8");
}
