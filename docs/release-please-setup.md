# Release Please: PR preparation

Status: ACTIVE operation; recorded activation December 17, 2026 through PR #15.
First publication: v2.1.0; see the [adoption record](version-tag-adoption-plan.md#adoption-history).

## Configuration
- Workflow: .github/workflows/release-please.yml. Main pushes/manual dispatch; reject non-main refs; serialize runs.
- Action v5.0.3: 551209b7dd10cb61b2fbcdce28aa097d1e689759.
- Root package "."; Node strategy; CHANGELOG.md; vMAJOR.MINOR.PATCH tags.
- Initial manifest 2.0.0; bootstrap f8c2273777d4cb8ba9b8fcd5633f2f535051fa31. Current manifest is authoritative.
- skip-github-release: true in action/config. Prepare PRs only. always-update: true keeps proposals current.
- Built-in GITHUB_TOKEN gets contents/issues/PR write only in this job. No PAT or npm package required.
- December 17: maintainer enabled Actions PR creation/approval setting; default token stayed read-only. Workflow submits no approving reviews.
- Solo approving-review count was zero in that settings check. Reverify current settings.

## Recurring cycle
1. Squash titles: fix -> PATCH; feat -> MINOR; real compatibility break -> !/BREAKING CHANGE.
2. Review package version, both lockfile versions, release manifest, changelog.
3. If GitHub asks, select Approve workflows to run. This permits CI execution, not code-review approval.
4. Require current Portfolio checks. Do not bypass pending checks.
5. Merge with authority. Record final main SHA.
6. Follow [release procedure](version-tag-adoption-plan.md): hosted proof, exact main artifact, annotated tag, immutable publication.
7. After verified publication, remove autorelease: pending; add autorelease: tagged and autorelease: published on merged release PR.
8. Check next real proposal. Stale pending label can block it.

Agreed UI-generation major: reviewed override. Do not invent an API break.
No releasable changes: success with no PR is expected.
Do not generate production changes solely to test bumps.

## Recorded verification
- Immutable v2/bootstrap source and attached archive verified.
- Official draft-07 config schema/pinned inputs validated using existing Ajv.
- Setup: 14 Node tests, lint, build passed on Node 22.23.2; no new npm packages; review found no actionable issue.
- PR #16 verified minor proposal, approval-gated CI, manual v2.1.0 publication, label cleanup.
- Subsequent dispatch passed without duplicate PR.
- Patch and second actual cycle remain unverified.
- Step 6 did not change deployment; later actions have separate evidence.

Sources: [pinned action](https://github.com/googleapis/release-please-action/tree/551209b7dd10cb61b2fbcdce28aa097d1e689759), [bootstrap](https://github.com/googleapis/release-please/blob/main/docs/manifest-releaser.md#bootstrapping), [workflow triggering](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow#triggering-a-workflow-from-a-workflow).
