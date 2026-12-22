import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

function validateFiles(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.name.toLowerCase() === ".git") throw new Error("Git metadata is forbidden in the site artifact");
    const full = path.join(directory, entry.name);
    const info = fs.lstatSync(full);
    if (info.isSymbolicLink() || (!info.isFile() && !info.isDirectory())) throw new Error("Only regular site files and directories are allowed");
    if (info.isDirectory()) validateFiles(full);
  }
}

export function syncToolsSite(source, destination) {
  const from = fs.realpathSync(source);
  const to = fs.realpathSync(destination);
  const comparable = value => process.platform === "win32" ? value.toLowerCase() : value;
  const left = comparable(from), right = comparable(to);
  if (left === right || left.startsWith(right + path.sep) || right.startsWith(left + path.sep)) throw new Error("Source and destination must not overlap");
  if (path.dirname(to) === to || !fs.existsSync(path.join(to, ".git"))) throw new Error("Destination must be a checked-out publishing repository");
  if (!fs.statSync(path.join(from, "index.html")).isFile()) throw new Error("Site index.html is missing");
  validateFiles(from);
  // All deletion targets are immediate children of the resolved publishing checkout.
  // Validate the complete source before removing obsolete publishing files.
  for (const entry of fs.readdirSync(to)) {
    if (entry.toLowerCase() === ".git") continue;
    const target = path.resolve(to, entry);
    if (path.dirname(target) !== to) throw new Error("Deletion target escaped publishing checkout");
    fs.rmSync(target, { recursive: true, force: true });
  }
  for (const entry of fs.readdirSync(from)) fs.cpSync(path.join(from, entry), path.join(to, entry), { recursive: true });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.length !== 4) throw new Error("Usage: node scripts/sync-tools-site.mjs SOURCE DESTINATION");
  syncToolsSite(process.argv[2], process.argv[3]);
}
