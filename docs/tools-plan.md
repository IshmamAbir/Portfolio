# Tools application sequence

Status: DIRECTORY IMPLEMENTED LOCALLY. The separate directory and portfolio menu source exist; both tools are Coming soon. Hosting, DNS, credentials, and publication are not provisioned or verified. Production navigation remains disabled until the destination is verified.

Current build, verification, and launch sequence: [tools deployment](tools-deployment.md). The sequence below describes the deferred working-tool phase; do not recreate the existing directory workspace.
Deferred processor contracts: [tools specification](tools-design-spec.md).

1. Confirm the destination repository and access to the supplied tools.example-portfolio.com domain.
2. Configure and verify the separate directory deployment using the linked deployment instructions.
3. Enable portfolio header links only after hosted verification succeeds.
4. Before adding working tools, confirm the processor contracts and resource-limit fixtures.
5. Build/test JSON Formatter first, then Case Converter; add their lazy feature routes only when implemented.
6. Verify EN/JA, themes, keyboard, limits, privacy, clipboard, mobile, and direct refresh before marking each tool Available.
7. Approve any genuinely new dependencies before installing them. Reuse the current locked toolchain.
8. Add a backend only for a concrete server requirement and an approved endpoint contract.

Portfolio remains root with /Portfolio/ base. Tools subdomain root uses /.
Current route: /. Future feature routes: /json-formatter, /case-converter. Planned entries currently use directory anchors.
npm workspaces share root lockfile; each app declares dependencies and owns build output.
Keep processing pure/browser-local first. Component state owns editor data.
No editor input/output in storage, URLs, analytics, or logs.
Reuse controls inside tools; extract shared packages only after real cross-app reuse.
Cross-subdomain preferences are separate.
Previous backend proposal: services/tools-api, Go standard library, REST/JSON. Reconfirm runtime/toolchain when activating that service.
Host API routes before assets and frontend fallback. Never return SPA HTML for an API or missing-asset request.
This plan approves no package installation, DNS change, deployment, or backend creation.
