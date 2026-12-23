# Portfolio

Bilingual engineering portfolio. Vue, Vuetify, Vite. JavaScript Options API; Pinia Option Stores.
Production base: /Portfolio/. Current package versions: manifests and lockfile.

## Start
1. Install Node from .node-version and npm from packageManager.
2. Run npm run setup.
3. Run npm run dev. Open the printed /Portfolio/ URL.
4. Run npm run check before handoff.

Default Node shim fails? Fix the selected runtime or use its explicit executable. Do not change pins to match a broken shim.
Windows: npm.cmd works when PowerShell blocks npm.ps1.

## Develop
Run the checks below before submitting changes. Keep application behavior, locale parity and accessibility covered by tests.

| Command | Use |
|---|---|
| npm run setup | Locked install + pinned Gitleaks/Chromium + readiness |
| npm run doctor | Inspect tools and dependencies |
| npm run dev | Development server |
| npm test | Node behavior and product checks |
| npm run lint:check | Read-only lint; npm run lint applies fixes |
| npm run build | Build + static entries/CV |
| npm run preview | Preview existing production output |
| npm run test:browser | Chromium checks against existing production output |
| npm run check | Full local gate |
| npm run security | Dependencies + current/history secrets; CodeQL stays CI-required |
| npm run security:setup | Verified scanner download into ignored project cache |
| npm run check:product | Product checks only; CI combines these with the separate security gate |

## Application
- Home: introduction, projects, experience, AI Workbench, writing, contact.
- About: complete profile, themed portraits, skills, education, credentials.
- EN/JA and light/dark preferences persist when storage works.
- DEV articles and GitHub stars load through public APIs. Local content remains usable on failure.
- CV: lazy native iframe plus direct PDF link.
- Content: src/data/. Modeled records: src/model/. Retrieval: src/services/.
- Interface text: src/locales/. Public site configuration: src/data/site.data.js.
- Files/CV: files/. Bundled portraits: src/assets/images/. Fonts/icons retain licenses.
- Assets use the Vite base or assetUrl(). Postbuild creates About/404 HTML shells.
- Keep legacy anchors, scroll/focus behavior, reduced motion, and preference precedence.
- Existing noindex remains. Changing indexing needs a separate decision.

## CI and deployment
- Pull requests to main: checks only.
- Windows tooling, Linux product checks, and Portfolio security checks feed required status Portfolio checks.
- Security: npm audit, Gitleaks, CodeQL JavaScript/Actions. High/critical and secrets block; moderate warns. PR/main and manual validation runs.
- Main push: successful checks permit a separate deployment job.
- Deployment consumes this run's retained checked archive, verifies SHA-256/source marker, and uploads the extracted site for native Pages deployment.
- Release archives reject unsafe paths, links and Git metadata. The checked site is deployed without rebuilding or creating Git commits.
- Only the portfolio deployment job receives Pages/OIDC write permissions, through the built-in token and github-pages environment. Portfolio deployment needs no custom token. Optional tools publication uses a separate, destination-scoped GitHub App token.
- Production deployments are serialized without cancelling an active deployment. Superseded PR checks can be cancelled.
- A local build proves no hosted result. Check public homepage, pasted About URL/refresh, assets, CV, missing-route status, languages/themes, keyboard, and mobile behavior.
- Reverify repository rulesets and required status checks before release.
- Solo maintenance needs no invented second-human approval gate.

## Release
Canonical repository: IshmamAbir/Portfolio. Former Portfolio-frontend origin redirects there.
Pages destination: https://ishmamabir.github.io/Portfolio/. The workflow requires Settings > Pages > Source: GitHub Actions; see the [migration and rollback procedure](docs/pages-actions-migration.md). Reverify live settings before release.
Main pushes deploy. Tags do not trigger this workflow.

Follow the [release procedure](docs/version-tag-adoption-plan.md) and [Release Please operation](docs/release-please-setup.md).
Release Please prepares reviewed version/changelog PRs. Maintainer publishes annotated tags and immutable releases.
Preserve the exact checked archive/checksum for rollback. Never move published tags.

## Planned work and reference
- [Tools setup and deployment](docs/tools-deployment.md): separate `apps/tools/` workspace, JSON Formatter, shared shell, historical verification and hosted acceptance. Production portfolio header links remain disabled; hosted behavior needs separate verification.
- [JSON Formatter](docs/json-formatter.md): current behavior, fidelity/limits, worker and preview, local files, shared toast, maintenance and tests.
- [Tools design](docs/tools-design-spec.md): implemented JSON contract and proposed Case Converter/backend contracts.
- [Tools sequence](docs/tools-plan.md).
