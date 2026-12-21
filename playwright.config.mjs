import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/browser",
  testMatch: "**/*.e2e.js",
  outputDir: "output/playwright/results",
  reporter: [["list"], ["html", { outputFolder: "output/playwright/report", open: "never" }], ["json", { outputFile: "output/playwright/results.json" }]],
  workers: 1,
  retries: 0,
  timeout: 30000,
  globalTimeout: 600000,
  use: { browserName: "chromium", baseURL: "http://127.0.0.1:4173/Portfolio/", reducedMotion: "reduce", trace: "retain-on-failure", screenshot: "only-on-failure" },
  projects: ["en", "ja"].flatMap(locale => ["light", "dark"].flatMap(theme => [360, 1440].map(width => ({
    name: `${locale}-${theme}-${width}`,
    metadata: { locale, theme },
    use: { locale, viewport: { width, height: 900 }, colorScheme: theme },
  })))),
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4173 --strictPort",
    url: "http://127.0.0.1:4173/Portfolio/",
    reuseExistingServer: false,
    timeout: 60000,
  },
});
