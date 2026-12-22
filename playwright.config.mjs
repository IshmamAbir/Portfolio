import { defineConfig } from "@playwright/test";
const toolsHeader = process.env.TOOLS_HEADER_TESTS === "1";
const port = process.env.PORTFOLIO_TEST_PORT || "4173";
const toolsPort = process.env.TOOLS_TEST_PORT || "4174";

export default defineConfig({
  testDir: "./tests/browser",
  testMatch: "**/*.e2e.js",
  outputDir: "output/playwright/results",
  reporter: [["list"], ["html", { outputFolder: "output/playwright/report", open: "never" }], ["json", { outputFile: "output/playwright/results.json" }]],
  workers: 1,
  retries: 0,
  timeout: 30000,
  globalTimeout: 600000,
  use: { browserName: "chromium", baseURL: `http://127.0.0.1:${port}/Portfolio/`, reducedMotion: "reduce", trace: "retain-on-failure", screenshot: "only-on-failure" },
  projects: [...["en", "ja"].flatMap(locale => ["light", "dark"].flatMap(theme => [360, 1440].map(width => ({
    name: `${locale}-${theme}-${width}`,
    metadata: { locale, theme },
    use: { locale, viewport: { width, height: 900 }, colorScheme: theme },
  })))), ...(toolsHeader ? [{ name: "tools-touch-1024", metadata: { locale: "en", theme: "light" }, use: { locale: "en", viewport: { width: 1024, height: 900 }, hasTouch: true } }] : [])],
  webServer: [{
    command: `node node_modules/vite/bin/vite.js preview ${toolsHeader ? '--outDir output/tools-header-dist ' : ''}--host 127.0.0.1 --port ${port} --strictPort`,
    url: `http://127.0.0.1:${port}/Portfolio/`,
    reuseExistingServer: false,
    timeout: 60000,
  }, ...(toolsHeader ? [{ command: `node node_modules/vite/bin/vite.js preview apps/tools --outDir ../../output/tools-shell-dist --host 127.0.0.1 --port ${toolsPort} --strictPort`, url: `http://127.0.0.1:${toolsPort}`, reuseExistingServer: false }] : [])],
});
