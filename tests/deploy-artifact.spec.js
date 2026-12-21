const assert = require("node:assert/strict");
const { test } = require("node:test");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const crypto = require("node:crypto");
const zlib = require("node:zlib");
const { execFileSync, spawnSync } = require("node:child_process");

function entry(name, type = "0", content = "", link = "") {
  const body = Buffer.from(content);
  const header = Buffer.alloc(512);
  header.write(name, 0, 100);
  for (const [offset, width, value] of [[100, 8, 0o644], [108, 8, 0], [116, 8, 0], [124, 12, body.length], [136, 12, 0]]) header.write(value.toString(8).padStart(width - 1, "0") + "\0", offset, width);
  header.fill(" ", 148, 156);
  header.write(type, 156, 1);
  header.write(link, 157, 100);
  header.write("ustar\0", 257, 6);
  header.write("00", 263, 2);
  header.write([...header].reduce((sum, byte) => sum + byte, 0).toString(8).padStart(6, "0") + "\0 ", 148, 8);
  return Buffer.concat([header, body, Buffer.alloc((512 - body.length % 512) % 512)]);
}

function shell() {
  if (process.platform !== "win32") return "bash";
  let directory = execFileSync("git", ["--exec-path"], { encoding: "utf8" }).trim();
  while (path.dirname(directory) !== directory) {
    const candidate = path.join(directory, "bin/bash.exe");
    if (fs.existsSync(candidate)) return candidate;
    directory = path.dirname(directory);
  }
  throw new Error("Git for Windows Bash is required to verify deployment archive handling");
}

test("deployment extracts a valid site and rejects Git metadata, traversal and linked archive entries", t => {
  const workflow = fs.readFileSync(path.resolve(".github/workflows/deploy.yml"), "utf8").replace(/\r\n/g, "\n");
  const block = workflow.split("      - name: Verify and extract checked build")[1].split("      - name: Publish checked build")[0].split("        run: |\n")[1];
  assert.ok(block, "deployment verification step exists");
  const script = block.split("\n").map(line => line.startsWith("          ") ? line.slice(10) : line).join("\n");
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-artifact-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const sha = "1".repeat(40);
  const archiveName = `portfolio-dist-${sha}.tar.gz`;
  const common = [entry("./index.html", "0", "<html>Safe</html>"), entry("./release.json", "0", JSON.stringify({ commit: sha }))];
  const cases = [
    ["valid", [], true],
    ["git-hook", [entry("./.git/hooks/pre-commit", "0", "must not execute")], false],
    ["traversal", [entry("../escaped.txt", "0", "must not escape")], false],
    ["symlink", [entry("./linked", "2", "", "../outside")], false],
    ["hardlink", [entry("./linked", "1", "", "./index.html")], false],
  ];
  for (const [name, extra, expected] of cases) {
    const directory = path.join(root, name);
    fs.mkdirSync(directory);
    const archive = zlib.gzipSync(Buffer.concat([...common, ...extra, Buffer.alloc(1024)]));
    fs.writeFileSync(path.join(directory, archiveName), archive);
    fs.writeFileSync(path.join(directory, "SHA256SUMS.txt"), crypto.createHash("sha256").update(archive).digest("hex") + "  " + archiveName + "\n", "utf8");
    const result = spawnSync(shell(), ["--noprofile", "--norc", "-e", "-o", "pipefail", "-c", script], { cwd: directory, env: { ...process.env, GITHUB_SHA: sha }, encoding: "utf8", windowsHide: true });
    if (expected) assert.equal(result.status, 0, result.stdout + result.stderr + result.error);
    else assert.notEqual(result.status, 0, name);
    assert.equal(fs.existsSync(path.join(root, "escaped.txt")), false);
    assert.equal(fs.existsSync(path.join(directory, "site/.git")), false);
  }
});
