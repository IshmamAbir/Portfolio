# Changelog

## [2.1.0](https://github.com/IshmamAbir/Portfolio/compare/v2.0.0...v2.1.0) (2026-12-17)


### Features

* add release workflow and configuration files for automated versioning ([#15](https://github.com/IshmamAbir/Portfolio/issues/15)) ([2a7cd6f](https://github.com/IshmamAbir/Portfolio/commit/2a7cd6f25f53e934ec81f1fa094a53d21348bef4))

## 2.0.0 - 2026-12-17

The second portfolio UI generation is a product milestone, published as immutable [v2.0.0](https://github.com/IshmamAbir/Portfolio/releases/tag/v2.0.0) at source commit `f8c2273777d4cb8ba9b8fcd5633f2f535051fa31`.

### Added

- A redesigned bilingual portfolio with English/Japanese content, light/dark themes, and updated branding.
- A dedicated About page, AI Workbench content, and project architecture diagrams.
- Project star counts with caching, richer article cards, and article loading on demand.
- Localized missing-page handling with a static 404 entry for GitHub Pages.
- Release preparation checks, a source/version marker, and retained production build archives with checksums.

### Changed

- Improved navigation, destination focus, saved scrolling, mobile language selection, and reduced-motion behavior.
- Theme-specific WebP portraits and base-aware delivery paths for images and the CV.
- Updated the Vue/Vite/Vuetify toolchain and localization setup; adopted ESLint flat configuration.
- Replaced the PDF viewer dependency with a browser-native PDF dialog and direct download fallback.
- Expanded CI checks for tests, lint, production builds, and static entries before main-branch deployment.

## 1.0.0 - Retrospective baseline

- Preserved the original UI at source commit `e3cb69fd1a43c8f987fee8733b5303170f551069`.
- Published the immutable baseline release on December 17, 2026, with the historical website archive and checksum.
- Retained historical manifest version `0.0.1` intentionally; the `v1.0.0` tag labels the original UI product milestone.
