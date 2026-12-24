# Tools application sequence

Status: DIRECTORY AND JSON FORMATTER IMPLEMENTED LOCALLY. The shared catalog marks JSON Formatter Available and Case Converter Coming soon. Hosted behavior, DNS, credentials and publishing settings need separate verification; source flags do not prove deployment. Portfolio production navigation remains disabled through its empty tools URL.

Current build, dated verification records and launch checks: [tools deployment](tools-deployment.md).
Implemented formatter behavior and maintenance: [JSON Formatter](json-formatter.md).
Case Converter/backend proposals: [tools design](tools-design-spec.md).

1. Inspect current hosting, destination repository, credentials and access to the supplied tools.example-portfolio.com domain; do not assume an earlier setup record is still current.
2. Verify the separate tools deployment, including JSON Formatter, with the linked hosted acceptance checks and record its exact source/artifact.
3. Obtain a performance acceptance decision for the retained 1 MiB input limit; local desktop/emulated measurements do not certify real mobile performance.
4. Enable portfolio header links only after the hosted destination is verified and that configuration change is authorized.
5. Keep JSON Formatter's fidelity, worker/preview, files, cancellation and shared-toast contracts covered while maintaining it. Build Case Converter only through its own approved scope.
6. Verify EN/JA, themes, keyboard, limits, privacy, clipboard, mobile and direct refresh for each tool. Record hosted evidence separately from catalog availability flags.
7. Approve any genuinely new dependencies before installing them. Reuse the current locked toolchain.
8. Add a backend only for a concrete server requirement and an approved endpoint contract.

Portfolio remains root with /Portfolio/ base. Tools subdomain root uses /.
Current routes: /, /json-formatter (both slash forms) and the missing-page view. Case Converter remains deferred at /case-converter; its Coming soon entry uses a directory anchor.
npm workspaces share root lockfile; each app declares dependencies and owns build output.
Keep processing pure/browser-local first. Component state owns editor data.
No editor input/output in storage, URLs, analytics, or logs.
Reuse controls inside tools; extract shared packages only after real cross-app reuse.
Cross-subdomain preferences are separate.
Previous backend proposal: services/tools-api, Go standard library, REST/JSON. Reconfirm runtime/toolchain when activating that service.
Host API routes before assets and frontend fallback. Never return SPA HTML for an API or missing-asset request.
This plan approves no package installation, DNS change, deployment, or backend creation.
