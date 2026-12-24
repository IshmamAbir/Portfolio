# Tools directory: build and deployment

The tools source lives in `apps/tools/`; its base is `/`. The portfolio remains at `/Portfolio/`. JSON Formatter is implemented at `/json-formatter/`; Case Converter is implemented at `/case-converter/` with a lazy view and module worker. Both have static direct entries and are marked **Available** after local acceptance. These source settings do not prove hosted availability. See the [JSON Formatter guide](json-formatter.md) and [Case Converter contract](tools-design-spec.md#case-conversion-contract) for their contracts and checks.

Dated verification sections below preserve the state and measurements from each recorded run. Their earlier catalog/routing/staging descriptions are historical; use the current source summary above and verify hosted state separately.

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

The shared catalog is `shared/tools/catalog.mjs`. Both sites use it; the header selects at most four shortcuts in catalog order. Planned entries link to directory headings. JSON Formatter and Case Converter have `status: 'available'`, at `/json-formatter/` and `/case-converter/`, after local implementation acceptance. Available means navigable app capability; record hosted acceptance separately. Production `toolsUrl` activation still requires hosted verification.

Tools preferences use guarded `tools-locale` and `tools-theme` keys. They are independent of portfolio preferences. The initial directory's `noindex, follow` policy remains a separate launch decision; catalog availability does not authorize changing indexing.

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
- Verify `/json-formatter` redirects correctly, `/json-formatter/` returns HTTP success, direct refresh works, and its assets, localized metadata, local files, clipboard, and shared CV fallback work. Record maximum-size performance acceptance separately. Local preview does not establish these hosted results.
- Verify both forms of `/case-converter/`, direct refresh, worker assets/CSP, localized metadata, all three mode groups, clipboard/download, Back/Forward and shared CV fallback. The case-specific input/result caps are 1/2 MiB UTF-8; the bounded preview must not shorten exports. Use synthetic text and record hosted acceptance separately from local Chromium checks.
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

## JSON Formatter local implementation: 2026-12-23

The user authorized the referenced design and plan for implementation. The feature extends the existing tools application: one lazy Options API view, a pure token-preserving processor, a strict UTF-8 file helper, matching EN/JA labels, and a static `/json-formatter/index.html`. It reuses the shell and preferences. No package, manifest version, portfolio base, production URL, catalog availability, or publishing setting changed. The reference analysis remains historical static evidence; no new competitor browser comparison is claimed.

| Local check | Result |
| --- | --- |
| Root Node tests / tools Node tests | 56 / 4 passed |
| Read-only lint, doctor/browser readiness, release consistency | Passed |
| Portfolio and tools production builds | Passed |
| Tools Chromium matrix, including formatter and shell | 122 passed |
| Portfolio Chromium regressions | 72 passed; 16 configured-only cases skipped |
| Separate configured cross-site fixtures | 18 passed |
| Final formatter screenshot checks | 10 passed; desktop/mobile and both themes inspected |
| npm audit; Gitleaks working/index/history | Passed without findings; CodeQL requires CI |
| Separate code and security reviews | Findings fixed and targeted verification passed |

The formatter tests cover syntax and literal fidelity, exact inclusive limits, explicit actions and invalidation, exact-byte downloads, strict UTF-8/BOM handling, local files, metadata, preferences, keyboard focus, overflow, privacy, safe text rendering, and route-state reset. Delayed/rejected file and clipboard operations and persisted `pagehide` are controlled mocks. Copy uses its own request sequence so it cannot cancel an import; `pagehide` clears native values as well as component state. Oversized editor text receives a bounded byte-counter check. Native picker cancellation, manual assistive technology, and actual back-forward-cache restoration remain **NOT VERIFIED**; full-document departure/Back and controlled persisted-page lifecycle checks passed.

Performance evidence: Windows, Intel Core Ultra 7 265H, Node 22.23.2, Chromium 160.0.8195.19. Each fixture ran once and three repeats at 1440px and 360px; the latter is viewport emulation on the same desktop CPU, without throttling. Fixtures were 19-byte JSON, 100 KiB and 1 MiB strings, a 1,048,575-byte wide array, depth 128, and an 18,255-byte input rejected by the output cap. Across these runs, the 1 MiB string handler took up to 22 ms; the wide-array handler took up to 299 ms and rendering delayed the next animation frame by up to 3.12 seconds. These timings are observations, not a supported-device performance guarantee. A worker alone would not resolve native textarea rendering cost.

The user chose to retain the 1 MiB local limit and require a performance decision before hosted launch. Do not advertise maximum-size performance or mark the catalog entry available yet. Hosted redirects/statuses/refresh/assets/CV, CI/CodeQL, production publishing, and the performance acceptance budget remain separate launch gates.

Logs, synthetic performance fixtures/results, reviews, screenshots, and task notes are retained under ignored `output/json-formatter/`, `output/json-formatter-*.log`, and `output/playwright/`. On this Windows runner, preview teardown waited after tests finished; only PIDs printed by task-owned preview runs were stopped, and the final runner summaries/exit statuses were collected. The working diff remains unstaged and uncommitted.

## JSON Formatter responsiveness amendment: 2026-12-23

The user approved the audit improvements described in the [current formatter guide](json-formatter.md). The processor now returns complete output plus a preview bounded to 1,000 lines or 16,384 UTF-16 code units. It never splits a literal surrogate pair. A localized preview notice and associated editor description distinguish partial display from complete data; the result byte count, Copy, and Download use the complete result. Clipboard failure on a preview directs visitors to the full download. Empty emission chunks are skipped and the view reuses the processor's byte count.

File loading announces its state and disables Format/Minify/Validate. Clear, edits, indentation, Sample, replacement files and departure invalidate old reads; older reads cannot clear a newer loading state. Failed reads retain prior valid input/results. A lazy feature-local module worker handles processing; active work is terminated on replacement/clear/departure, request IDs reject stale results, and worker startup/runtime/message failures preserve input with localized retry guidance. No new package, backend, storage, URL payload, or network processing is introduced.

The preview-only wide-array handler still reached 749 ms at 360px/4x CPU, so the conditional worker was needed. On the same Core Ultra 7 265H / Windows / Chromium 160.0.8195.19 runner, three worker samples of the 1,048,575-byte / 524,287-value array (four-space output 3,670,011 bytes) measured:

| Profile | Maximum click handler | Maximum zero-delay timer | Maximum result completion | Maximum settled preview |
| --- | ---: | ---: | ---: | ---: |
| 1440px, normal CPU | 2.9 ms | 4.8 ms | 188 ms | 235 ms |
| 360px, 4x CPU throttling | 12.2 ms | 24.2 ms | 241 ms | 731 ms |

The visible result was 1,000 lines / 6,994 code units while exports retained all 524,289 lines. Measurements separate initial feedback, worker completion, and two animation-frame callbacks after completion; they are local diagnostic observations, not physical paint measurements or a real-device guarantee. CDP CPU throttling and desktop workers do not model a phone's complete CPU/GPU/memory behavior. The earlier audit's 17.3-second throttled full-result case remains historical evidence; no full-result rendering occurs now. The 1 MiB cap remains as requested. Performance approval for hosted launch is still separate.

Fresh checks and independent review results for this amendment are recorded under ignored `output/json-formatter-improvements/` and `output/playwright/formatter-improvements/`. Controlled worker/file/clipboard failures and cancellation are labeled mocked; native worker loading, failure/retry, output preview and full export are also exercised locally. Hosted worker assets/CSP/redirects and CI/CodeQL remain **NOT VERIFIED** until the corresponding hosted/CI runs.

The final responsiveness rerun recorded 57 root Node tests, 4 tools Node tests, 190 regular tools browser checks plus 2 focused touch/normal-motion shell checks, and 72 portfolio browser passes with 16 configured-only skips. Read-only lint, both builds, separate code/security review and the security retry passed. Three final samples per profile measured a maximum main-thread handler of 4.7 ms at 1440px and 13.5 ms at 360px/4x CPU; maximum settled-preview times were 350.5 ms and 864.7 ms. The same 1,048,575-byte wide array and 3,670,011-byte output were used. These later observations supplement the earlier phase measurements above; desktop throttling is not a real-device guarantee. The first aggregate check stopped on an incomplete Gitleaks report; the retry passed without policy changes. CodeQL remained CI-only.

## Shared toast implementation: 2026-12-23

The formatter uses the shared `apps/tools/src/components/ToolToast.vue` for Copy/Minify/validation success and errors. It appears at the top right, closes after three seconds, and replaces/restarts on each notification, including identical repeated results. Reset/edit/options/Sample/departure remove stale notifications. Existing inline status/alert regions and validity borders remain; the duplicate visual toast is hidden from assistive technology. The [formatter guide](json-formatter.md#feedback-and-reusable-toast) documents reuse.

| Local check | Recorded result |
| --- | --- |
| Root / tools Node suites | 57 / 4 passed |
| Tools browser matrix | 222 passed, including 30 toast cases across 10 regular profiles and existing touch/normal-motion checks |
| Portfolio browser regressions | 72 passed; 16 configured-only skips |
| Read-only lint, doctor/release consistency, both builds and whitespace | Passed |
| Independent code/basic-security review | Passed; active-toast browser Back checked twice |
| npm audit and Gitleaks working/index/history | Passed on retry, no findings or waivers; initial scanner incompleteness retained in the local record |

EN/JA, both themes, 360/1440px and 768/1024px were exercised. Clipboard responses/delays and clock advancement were controlled mocks; worker processing and the local production UI were real. Representative mobile/desktop screenshots were inspected. Evidence is retained under ignored `output/tools-toast/` and `output/playwright/tools-toast/`. These are historical local results; this documentation update does not rerun or certify them for later changes. Hosted deployment, CI/CodeQL, real-device performance and manual screen-reader output remain **NOT VERIFIED**.
