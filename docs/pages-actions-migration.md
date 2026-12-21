# GitHub Pages Actions migration

## Publishing contract

Pull requests to main validate only. A main push deploys only after Portfolio checks succeeds, including Windows, Linux/browser, and security gates. Tags do not deploy.

The deployment job downloads the current run's exact checked archive by artifact ID. It verifies SHA-256, rejects unsafe paths/links/Git metadata, and checks release.json against the source SHA. Official SHA-pinned Pages actions upload the extracted site and deploy it without rebuilding. The Pages artifact name includes the run ID and attempt, so rerunning a failed deployment cannot select an earlier attempt's upload. Only this job has pages: write and id-token: write, with contents: read. The github-pages environment exposes the deployed URL.

Production deployment concurrency is pages-production, with cancellation disabled. Workflow cancellation is enabled only for PRs. GitHub may replace an older pending run with a newer pending run; this is not a promise to deploy every intermediate commit.

## Cutover

1. Confirm canonical repository IshmamAbir/Portfolio, administrator access, current main SHA, required Portfolio checks, Pages URL/domain/HTTPS, and github-pages environment rules. Keep existing required checks and review requirements; do not bypass protections.
2. Record the working hosted release.json and successful main/Pages run links. Download that main run's portfolio-dist archive and SHA256SUMS.txt before expiry; verify the checksum and release marker. Preserve gh-pages at its recorded commit.
3. Require the migration PR's full checks, then merge normally. Record the final merged SHA and its main-push run.
4. Set Settings > Pages > Build and deployment > Source to GitHub Actions. Preserve custom domain and HTTPS. Set github-pages deployment branches to Selected branches and tags, allowing the main branch only; do not add required reviewers or a wait timer. If existing reviewers/protections conflict, resolve that explicitly rather than bypassing them.
5. If the first deployment failed before the source/environment change, rerun failed jobs on that same main run. Its retained artifact must still exist. Do not substitute a local build or deploy from the PR run.
6. Require successful final-main CI and native Pages deployment. Verify the public release.json commit equals the final merged SHA, allowing for cache propagation. Confirm home and direct /about/ refresh return usable pages, missing routes retain HTTP 404 behavior, and bundled assets/fonts/CV load. Exercise EN/JA, light/dark, 360px/1440px, keyboard navigation, menu/dialog focus, and reduced motion. Record local/mocked and hosted evidence separately.
7. After success, inspect all workflows and other consumers before deleting repository GH_TOKEN and EMAIL secrets. Never print their values. Leave gh-pages available for immediate cutover rollback; do not delete tags or release artifacts.

## Rollback

During cutover, restore the recorded Pages source gh-pages / (root), domain/HTTPS, and environment branch rules so the preserved branch can deploy again. Confirm its hosted release marker and essential routes/assets/CV. Keep the new publisher from running concurrently while branch mode is restored; native deployment must fail rather than overwrite the rollback. Record the restored source SHA and run links.

After later releases, gh-pages may be stale. Use the retained known-working archive/checksum, not an assumed branch tip. This migration adds no arbitrary-artifact rollback workflow. Prepare and review a dedicated restoration change/runbook against the recorded artifact when needed, preserving its original release marker and published tags. Never rerun the retired force-push workflow as an implicit rollback, and never force-move a release tag.

## Observed baseline and acceptance

On December 21, 2026, the signed-in repository UI confirmed IshmamAbir/Portfolio is public and owned by the current account. Pages used gh-pages / (root), no custom domain, and required HTTPS at https://ishmamabir.github.io/Portfolio/. The recorded Pages run was [50714628972](https://github.com/IshmamAbir/Portfolio/actions/runs/50714628972). These are pre-cutover observations, not migration success evidence.

API read-back confirmed administrator access, required Portfolio checks with strict up-to-date checks and PR merges, and no required human approvals. The environment allowed main and gh-pages without reviewers or a wait timer. The working source was 6219b7b6a162833b9d59e6f94d129c3328c28ab6, from [main run 50714380394](https://github.com/IshmamAbir/Portfolio/actions/runs/50714380394); gh-pages was 48aab0f0c1e6dd561df03ccfa30002b0954843cc. Checked archive artifact 17402020594 was downloaded and its SHA-256 and release marker verified against the hosted marker. Local rollback files are under ignored output/pages-rollback-build/ and the settings snapshot is output/pages-baseline.json; preserve them through cutover.

Record the PR, final SHA, retained baseline archive/checksum, final CI/deployment links, environment read-back, hosted marker and UI results, and credential cleanup outcome before marking the migration complete.

Reference: [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
