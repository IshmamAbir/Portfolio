# Version and release procedure

Status: ACTIVE procedure plus HISTORICAL adoption record. Recheck refs, settings, and hosted results before release.

## Policy
| Change | Version |
|---|---|
| Compatible fix | PATCH |
| Compatible feature | MINOR; reset PATCH |
| Breaking documented compatibility | MAJOR; reset MINOR/PATCH |
| Explicitly agreed UI generation | Product milestone may use MAJOR |
| Preview | Intended version plus -rc.N |

Use MAJOR.MINOR.PATCH in manifests; vMAJOR.MINOR.PATCH in tags.
UI-generation majors are a project convention beyond strict public-API SemVer.
Ordinary visual edits do not imply a major. Do not invent an API break to drive automation.

## Publish only with authority
1. Recheck repository, Pages destination, intended version, local/remote tags, and exact committed source.
2. Advice, edits, commits, tags, pushes, merges, publication, and deployment are distinct actions. Reuse session authority; do not extend it.
3. Preserve unrelated files/index. A dirty checkout does not prevent tagging an explicit verified SHA.
4. Release change: npm version VERSION --no-git-tag-version. Review both manifests. All three manifest fields must match; bot proposals also update .release-please-manifest.json.
5. Require Portfolio checks on the intended merge state. Merge through the authorized process.
6. Record final main SHA, including squash changes. Verify that SHA's CI, Pages deployment, and public release.json.
7. Check home, direct About/refresh, assets, CV, missing-route HTTP 404, EN/JA, themes, keyboard, mobile/desktop. Separate local/mocked/hosted proof.
8. Download the exact main-build archive/checksum. Verify SHA-256 and marker. Do not substitute a local rebuild or temporary PR artifact.
9. Recheck tag collision. Correct existing target: report satisfied. Published different target: select a new version. Never force-move/reuse/delete it.
10. Create annotated tag at verified SHA. Sign only when configured. Push only that tag.
11. Draft release from existing tag. Include source/version, CI/deployment links, limits, archive, checksum.
12. Publish immutable release with authority. Verify target and asset digests.
13. Clear Release Please pending labels only after publication verification.

~~~powershell
git tag --list $releaseTag
git ls-remote --tags origin "refs/tags/$releaseTag" "refs/tags/$releaseTag^{}"
git show "${releaseCommit}:package.json"
git show "${releaseCommit}:package-lock.json"
# After exact source/version/tag checks and authorization:
git tag -a $releaseTag $releaseCommit -m "Portfolio $releaseTag"
git push origin "refs/tags/$releaseTag"
~~~

Before mutation, mark applicable authority/source/version/checks/hosted/artifact/tag checks PASS, FAIL, or NOT VERIFIED.
Missing evidence stays missing. Passing PR checks alone do not prove stable production readiness.
Never use git push --tags or create floating aliases unless requested.
Main pushes deploy. Tags do not trigger this workflow.
Pages publishes the verified artifact through GitHub Actions, using the github-pages environment and deployment-job-only Pages/OIDC permissions. No branch push or custom deployment token is required.
For migration, verification, and rollback, follow the [Pages procedure](pages-actions-migration.md). Preserve the exact working archive/checksum and its tag; an old run is not a rollback mechanism if its artifact has expired or the run uses the retired branch publisher.

## Adoption history
December 16, 2026 snapshot: package 0.0.1; remote main e3cb69f; local v0.0.1/v0.0.2; no remote tags returned.
December 17 correction: Portfolio-frontend redirects to IshmamAbir/Portfolio, repository ID 621160787.
Recorded Pages: gh-pages root; https://ishmamabir.github.io/Portfolio/. Reverify before acting.

| Step | Recorded outcome |
|---|---|
| 1 | Confirmed repository/Pages destination |
| 2 | Retrospective v1.0.0; historical manifest 0.0.1 retained |
| 3 | December 17 ruleset/API read-back passed; negative tests not claimed |
| 4 | Prepared 2.0.0, marker/archive/checksum, 90-day retention; 14 local tests/lint/build/archive checks passed after Education restoration |
| 5 | Immutable v2.0.0 at f8c2273777d4cb8ba9b8fcd5633f2f535051fa31; CI/Pages/marker/HTTP checks passed |
| 6 | PR-only Release Please activated through PR #15; earlier redesign commits excluded |
| 7 | v2.1.0 at 2e458703a1ee05079450bce797e2d849a097c706; archive/deployment verified; lifecycle labels cleared |

v2 CI: [main](https://github.com/IshmamAbir/Portfolio/actions/runs/49963466498), [Pages](https://github.com/IshmamAbir/Portfolio/actions/runs/49963531631).
Maintainer completed v2 publication. Agent did not repeat the full interactive UI matrix.

## Remaining live acceptance
- Failing PR rejection and published-tag mutation rejection: NOT VERIFIED. Do not attack production history to test them.
- Minor proposal, bot-workflow approval, manual publication, label cleanup: recorded above.
- Patch proposal and second real release: await real changes. No artificial production commits.
- Reject stale hosted markers and mismatched deployed archives.
- PR checks cannot deploy; main deploys only the checked artifact.
- No npm publication, commitlint, semantic-release, Changesets, or local hooks introduced.

Sources: [SemVer](https://semver.org/), [Git tags](https://git-scm.com/docs/git-tag), [immutable releases](https://docs.github.com/en/code-security/concepts/supply-chain-security/immutable-releases).
