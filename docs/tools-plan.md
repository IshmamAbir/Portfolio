# Tools application sequence

Status: PLANNED. Architecture proposal only. No tools app/API/hosting/menu exists.
Detailed contracts: [tools specification](tools-design-spec.md). Confirm the development workflow before implementation.

1. Confirm tool contracts/resource-limit fixtures before implementation.
2. Approve package changes; choose compatible versions from actual manifests/docs.
3. Add separate apps/tools frontend workspace, directory, lazy routes, local shell.
4. Build/test JSON formatter, then case converter.
5. Verify EN/JA, themes, keyboard, limits, privacy, clipboard, mobile, direct refresh.
6. Select real tools domain/hosting/fallback behavior. Example tools.example.com is not a destination.
7. Deploy tools separately. Add portfolio links only after destination verification.
8. Add backend only for a server requirement and approved endpoint contract.

Portfolio remains root with /Portfolio/ base. Tools subdomain root uses /.
Planned routes: /, /json-formatter, /case-converter.
npm workspaces share root lockfile; each app declares dependencies and owns build output.
Keep processing pure/browser-local first. Component state owns editor data.
No editor input/output in storage, URLs, analytics, or logs.
Reuse controls inside tools; extract shared packages only after real cross-app reuse.
Cross-subdomain preferences are separate.
Previous backend proposal: services/tools-api, Go standard library, REST/JSON. Reconfirm runtime/toolchain when activating that service.
Host API routes before assets and frontend fallback. Never return SPA HTML for an API or missing-asset request.
This plan approves no package installation, DNS change, deployment, or backend creation.
