import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = fileURLToPath(new URL("../", import.meta.url));
const vite = path.join(root, "node_modules/vite/bin/vite.js");
const portfolioOrigin = `http://127.0.0.1:${process.env.PORTFOLIO_TEST_PORT || "4173"}`;
const toolsOrigin = `http://127.0.0.1:${process.env.TOOLS_TEST_PORT || "4174"}`;

function build(directory, output, overrides) {
  const result = spawnSync(process.execPath, [vite, "build", "--outDir", path.join(root, output)], {
    cwd: path.join(root, directory), env: { ...process.env, ...overrides }, stdio: "inherit",
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`Shell fixture build failed: ${output} (${result.status})`);
}

build(".", "output/tools-header-dist", { VITE_TOOLS_URL: toolsOrigin });
fs.cpSync(path.join(root, "files"), path.join(root, "output/tools-header-dist/files"), { recursive: true });
build("apps/tools", "output/tools-shell-dist", { VITE_PORTFOLIO_URL: `${portfolioOrigin}/Portfolio/` });
