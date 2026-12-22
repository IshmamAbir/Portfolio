# Tools directory: build and deployment

The directory source lives in `apps/tools/`; its base is `/`. The portfolio remains at `/Portfolio/`. The initial JSON Formatter and Case Converter entries are **Coming soon**; neither processor is implemented.

## Local commands

Use the repository's pinned Node/npm toolchain and existing dependencies. No new third-party npm package is required. The workspace declares its own dependencies, with one root lockfile.

```powershell
npm run dev:tools
npm run test:tools
npm run build:tools
npm run test:tools:browser
npm test
npm run lint:check
```

The tools development server uses port 5174 and preview/browser checks use 4174. `TOOLS_TEST_PORT` and `PORTFOLIO_TEST_PORT` can select unused ports for local browser checks. Do not reuse or stop an unrelated preview server.

The shared catalog is `shared/tools/catalog.mjs`. Both sites use it; the header selects at most four shortcuts in catalog order. Planned entries link to directory headings. Only change an entry to `available` and provide its root-relative `path` after that feature exists and its hosted URL is verified.

Tools preferences use guarded `tools-locale` and `tools-theme` keys. They are independent of portfolio preferences. The initial directory uses the proposed `noindex, follow` default while both entries are Coming soon; reconsider indexing explicitly when useful working tools launch.

## Shared shell maintenance and local verification

The shared presentation is in `shared/ui/`: header, footer, language/Tools controls, lazy native PDF dialog, icons, branding URL imports, and common CSS. Keep app routing, metadata, theme persistence, and CV activation in the app adapters. Identity, the complete social list, and site configuration live in `shared/site/site.mjs`; navigation construction lives in `shared/site/navigation.mjs`. Portfolio data exports remain compatible with its modeled services.

Keep corresponding shell labels equal in the root and tools EN/JA dictionaries; the focused parity test checks the keys used by the shared components. Shared Vue/JS sources are covered by the same Options API and remote-request lint boundaries. Shared component icons use the existing local SVG adapter. The publication filter covers shared UI/site/catalog sources, branding, fonts, CV, icons, shell dictionaries, and fixture inputs.

Tools reads `VITE_PORTFOLIO_URL`, defaulting to `https://ishmamabir.github.io/Portfolio/`. Both trailing-slash forms are supported. Tools links retain the portfolio base; its own Back to top and skip link preserve the current tools path/query. Portfolio `siteInfo.toolsUrl` remains empty, so this change does not activate its production Tools navigation.

Build separate cross-site fixtures without replacing either production output:

```powershell
npm run build
npm run build:tools
node scripts/build-shell-fixtures.mjs
$previousShellTestMode = $env:TOOLS_HEADER_TESTS
try {
  $env:TOOLS_HEADER_TESTS = '1'
  npm run test:browser -- --grep 'tools navigation supports|shared shell'
} finally {
  if ($null -eq $previousShellTestMode) {
    Remove-Item Env:TOOLS_HEADER_TESTS -ErrorAction SilentlyContinue
  } else {
    $env:TOOLS_HEADER_TESTS = $previousShellTestMode
  }
}
```

The fixture script uses child-process environments and writes only `output/tools-header-dist` and `output/tools-shell-dist`. It reads `PORTFOLIO_TEST_PORT`/`TOOLS_TEST_PORT` (defaults 4173/4174). Configured browser mode previews those two fixtures; publication still retains `apps/tools/dist`. Never copy fixture output into a deployment artifact.

For a targeted tools run, call the installed CLI directly, since nested npm workspace scripts can consume extra flags:

```powershell
node node_modules/playwright/cli.js test --config apps/tools/playwright.config.mjs --grep 'shared header' --project en-light-360
```

The full tools suite covers EN/JA, both themes, 360/1440px and 768/1024px, with focused desktop-touch and normal-motion cases. It checks navigation dismissal, nested Escape, storage failure, CV lazy fetching/fallback/focus, route-local top navigation, skip focus, grids, and missing pages. Cross-site checks compare equal-viewport shell dimensions and control styles, and exercise both directions with controlled GitHub/DEV responses labelled mocked. Screenshots/reports stay under `output/playwright/`. Local previews do not establish hosted HTTP status, DNS, or HTTPS behavior.

## External setup: not provisioned by the source change

`tools.example-portfolio.com` is the supplied target domain. `IshmamAbir/tools-pages` is the proposed separate publishing repository; confirm its name and account access before provisioning. No repository, domain ownership, DNS, GitHub App, or live deployment is established by this document.

1. Create or confirm the destination repository and initialize a `gh-pages` branch with an initial commit. The publisher requires an existing branch and preserves its history.
2. In that repository, select Pages publishing from the `gh-pages` branch root. Keep the portfolio repository's Pages source as GitHub Actions.
3. Configure the tools custom domain in the destination repository's Pages settings. Point the DNS `tools` CNAME to `ishmamabir.github.io`, without a repository path. Verify domain ownership, wait for certificate provisioning, and enable HTTPS. Follow [GitHub's domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
4. Create a GitHub App with contents-write permission, installed only on the destination repository. Add `TOOLS_PAGES_APP_ID` and `TOOLS_PAGES_APP_PRIVATE_KEY` as secrets in the source repository. The workflow requests a token scoped to `tools-pages`, does not persist checkout credentials, and pushes only `gh-pages`. A source-repository `GITHUB_TOKEN` is insufficient for this cross-repository publication; its pushes also do not trigger Pages builds. See [GitHub's token behavior](https://docs.github.com/en/actions/concepts/security/github_token).
5. Set source repository variable `TOOLS_PAGES_ENABLED=true` only when setup is ready. The default unset value disables publishing without disabling validation.
6. Use the workflow's manual Run workflow action on `main` for the first launch or a retry. It runs validation and security gates before publishing the newly checked exact-SHA artifact. Enabling a variable alone does not start a run. Manual runs do not publish the portfolio. See [manual workflows](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow).

Main pushes publish tools only when relevant paths change and every required gate passes. Pull requests validate but never publish. Checksums and the source-SHA marker are verified before the destination is synchronized. Obsolete files are removed, Git metadata is preserved, and publication adds a normal commit without force-pushing. The retained artifact includes `CNAME`, `.nojekyll`, fonts, and licenses. The source publish job pushes the site; confirm the destination's separate Pages build/deployment also succeeds.

## Hosted acceptance and rollback

- Record the source SHA, source Actions run, retained artifact, destination commit, destination Pages run, and target URL.
- Verify HTTPS homepage, icons/fonts, both languages/themes, keyboard access, deep-link headings, and Back to portfolio.
- Request a genuinely missing URL: require HTTP 404 and the localized missing-page UI. Vite preview's fallback does not prove hosted HTTP status.
- After hosted checks pass, set production `siteInfo.toolsUrl` to `https://tools.example-portfolio.com` through the normal reviewed portfolio change/deployment process. Verify the header on the hosted portfolio.
- Retain the previous working tools artifact. Roll back by verifying and republishing those bytes as a new destination commit, retaining the original source marker. Do not move tags or force-push publishing history.

Until those external steps run, report hosting, GitHub App permissions, DNS, certificates, and deployment as **NOT VERIFIED**. No version bump, tag, release, or publication is implied by local implementation.

## Local verification: 2026-12-21

Verified on Node 22.23.2 on branch `feat/tools-directory`, against the uncommitted implementation:

| Check | Result |
| --- | --- |
| Combined Node suites: root, catalog, tools | 48 passed |
| Read-only ESLint, including tools/shared source | Passed |
| Portfolio and tools production builds | Passed |
| Tools browser suite: EN/JA, light/dark, 360/1440px plus 768/1024px | 20 passed |
| Existing portfolio browser regressions and disabled Tools configuration | 40 passed; 8 configured-only cases intentionally skipped |
| Configured header suite: 8 locale/theme/width combinations plus desktop-width touch, each run twice | 18 passed |
| Whitespace and documentation links/policy | Passed |

Local browser tests mock the portfolio's public API responses; tools navigation uses two real local preview servers. Screenshots were inspected for English desktop and Japanese mobile layouts. Evidence is retained under `output/tools-implementation/` and `output/playwright/`. The independent code review found a missing publication trigger for font/Node changes; a regression test failed before the filter fix and passed afterward. Keyboard/hover regression failures led to an attached disclosure instead of a detached overlay.

GitHub CI, full live security scans, repository provisioning, DNS, HTTPS, and hosted behavior have not been verified by these local checks. Production `toolsUrl` and tools publishing remain disabled.

## UI alignment verification: 2026-12-22

Implementation is on `feat/tools-directory`, with no staging, commits, release, or publication by this task. Node 22.23.2 and npm 10.9.8 were used from their installed directory through a process-local PATH because the nvm launcher could not resolve the installed version.

- Root Node suite: 49 passed; tools Node suite: 4 passed. Read-only ESLint and both production builds passed.
- Tools browser matrix: 52 passed. Portfolio regressions: 40 passed, with 16 configured-only cases skipped in default mode.
- Both dev apps loaded branding, both fonts, and SVG controls without page/HTTP errors after the initial Vite dependency optimization completed.
- Configured cross-site browser matrix: 18 passed, including shell geometry/control style parity, branding home links, About/section/shortcut destinations, focus, preference isolation, and desktop touch. Representative mobile/desktop footer rectangle parity also passed. Final evidence and screenshot review are recorded in `output/ui-alignment/progress.md`.
- Initial About focus and native fragment-entry focus races were reproduced and covered by Node/browser regressions. The independent review found a stale load-wait callback; a failing Node regression for newer routes, saved positions, and early-return navigation passed after cancellation was added. No review findings remain deferred.
- Production HTML/JS/CSS contain no localhost fixture URLs; static entries, both emitted logos/fonts, the bundled tools CV, and the default portfolio destination were checked. Header/footer comparison sheets for every locale/theme at 360px/1440px, Japanese wrapping, dropdown focus, and mobile/desktop CV controls were visually inspected under `output/playwright/ui-alignment/` and `output/playwright/tools/results/`.
- On this Windows runner, Playwright preview teardown waited after test completion; only the server PIDs printed by task-owned runs were stopped, then the real runner exit status and summary were collected.
- The existing staged patch was hash-compared against the initial snapshot and remained unchanged. No dependency or version edit was required for alignment.

GitHub CI, security scanner execution, DNS, certificates, provisioning, and hosted deployment remain **NOT VERIFIED**. Browser-native PDF rendering is outside DOM assertions; the visible fallback link and real local PDF response are checked.
