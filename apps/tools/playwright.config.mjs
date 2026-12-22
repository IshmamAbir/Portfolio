import { defineConfig } from "@playwright/test";
const port = process.env.TOOLS_TEST_PORT || "4174";
export default defineConfig({
  testDir: "./tests/browser", testMatch: "**/*.e2e.js", workers: 1,
  outputDir: "../../output/playwright/tools/results",
  reporter: [["list"], ["html", { outputFolder: "../../output/playwright/tools/report", open: "never" }]],
  use: { baseURL: `http://127.0.0.1:${port}`, reducedMotion: "reduce", screenshot: "only-on-failure", trace: "retain-on-failure" },
  projects: [...["en", "ja"].flatMap(locale => ["light", "dark"].flatMap(theme => [360, 1440].map(width => ({
    name: `${locale}-${theme}-${width}`, metadata: { locale, theme }, grepInvert: /shared header touch|shared page normal motion/, use: { locale, viewport: { width, height: 900 } },
  })))), ...[768, 1024].map(width => ({ name: `en-light-${width}`, metadata: { locale: "en", theme: "light" }, grepInvert: /shared header touch|shared page normal motion/, use: { locale: "en", viewport: { width, height: 900 } } })),
  { name: "touch-1024", metadata: { locale: "en", theme: "light" }, grep: /shared header touch/, use: { viewport: { width: 1024, height: 900 }, hasTouch: true } },
  { name: "motion-1440", metadata: { locale: "en", theme: "light" }, grep: /shared page normal motion/, use: { viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" } }],
  webServer: { command: `node ../../node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port ${port} --strictPort`, url: `http://127.0.0.1:${port}`, reuseExistingServer: false },
});
