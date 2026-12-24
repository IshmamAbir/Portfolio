# Tools design proposal

Date: 2026-12-05. Directory rollout updated: 2026-12-21.
Status: DIRECTORY, JSON FORMATTER AND CASE CONVERTER IMPLEMENTED LOCALLY. The API remains deferred; hosted availability is not verified.

The shared catalog exposes locally accepted tools as Available. These source flags do not establish hosted verification. See [current setup and launch steps](tools-deployment.md). The [JSON Formatter guide](json-formatter.md) and [Case Converter contract below](#case-conversion-contract) describe the implemented features. The user's 2026-12-23 implementation request approved the Case Converter proposal. Backend sections remain proposals; no deployment is authorized.

## Application boundaries
- Portfolio stays repository root, base /Portfolio/.
- Separate apps/tools frontend; tools subdomain root base /.
- Current routes: directory /, /json-formatter, /case-converter (both slash forms), and unknown-page view. Both features have generated direct static entries.
- Selected target: tools.example-portfolio.com on a separate GitHub Pages repository. Domain access and hosted behavior remain unverified.
- Own build/deployment per app. Keep portfolio commands/output unchanged.
- Workspaces ["apps/*"]; one npm lockfile; private tools package with explicit ESM type.
- Each app declares complete dependencies even when hoisted.
- JSON feature: src/features/json-formatter/{JsonFormatterView.vue,formatter.js,formatter.worker.js,files.js}. Case feature: src/features/case-converter/{CaseConverterView.vue,converter.js,converter.worker.js}.
- Own router/locales/plugins/common controls/tests. Create models/services/stores only for actual use.
- Pure processors in feature-local workers. The formatter route is directly imported; Case Converter and missing-page views are lazy-loaded. No portfolio-component imports.
- Current root aliases: dev:tools, build:tools, test:tools, test:tools:browser; lint:check covers both apps. Output apps/tools/dist.
- Tools tests need explicit command; root tests/*.spec.js does not discover them.
- Separate dev-server port. Do not run portfolio postbuild for tools.
- Frontend conventions: JavaScript, Options API, scoped CSS, EN/JA, native fetch when needed, Option Stores only for shared state.

## Navigation
- Use history router with app-local BASE_URL. Localized document title and h1; destination heading focus.
- Tools navigation stays within app. Cross-subdomain links use real absolute URLs.
- toolsUrl config: empty hides portfolio Tools menu; enable only verified URLs.
- Desktop dropdown/mobile group: at most four catalog entries plus the directory link; planned entries link to card headings. Close menu after choice.
- Provide Portfolio link from tools.
- Leaving feature discards editor state. Never put editor content in router history/URL/store/storage.
- Persist only guarded theme/locale preferences under tools-specific keys.
- Saved valid locale -> browser language -> English. Default theme light.
- Subdomain storage is separate; portfolio preference values do not automatically transfer.

## Shared interaction and limits
- Labeled input/read-only output textareas. Explicit Format/Minify/Convert actions.
- Preserve input on error. Invalidate old output/disable Copy after input/options change.
- Clear removes input/output/messages. Copy current output only after user action.
- Clipboard failure: localized message; keep output selectable.
- Explain browser-local processing. No input/output API, telemetry, log, or error-report upload.
- Render text safely. No eval or v-html for editor data.
- Side-by-side when space permits; stack at 360 px; no page overflow.
- Visible keyboard focus; labeled/status controls; at least 44 px action targets.
- Announce short messages, not complete output. Editors may scroll internally.
- Implemented JSON limits: 1 MiB UTF-8 input; 4 MiB output; depth 128 containers. Other tools need their own resource contract.
- One configuration owns limits. Reject; do not truncate.
- JSON processing limits apply to the complete result. Its display preview is separately bounded and clearly labeled; Copy/Download retain the complete result.
- Enforce depth/output while scanning. Measure desktop/mobile before increasing limits.
- Limits are design choices, not measured performance claims.

## JSON contract
Pure formatJson(text, {mode, indent}) and validateJson(text). Format defaults to two spaces, with four-space and tab options. Explicit Minify, Validate, Copy, Clear, Sample, strict UTF-8 local import, and exact-result download are implemented. The [JSON Formatter guide](json-formatter.md) describes the complete current contract, files and checks; [deployment records](tools-deployment.md#json-formatter-local-implementation-2026-12-23) retain implementation history.
Large results show at most 1,000 lines or 16,384 UTF-16 code units without splitting surrogate pairs. A localized notice explains that Copy/Download include the complete output, and the byte count describes that complete result. A native module worker processes explicit actions; Clear/edit/options/Sample/file selection/departure cancel active work. Loading a file visibly disables processing until it settles or the user replaces/cancels it. Worker failures preserve input and allow retry. No payload leaves the browser.
The shared ToolToast component shows Copy/Minify/validation success and errors at the top right for three seconds, replacing/restarting on a new result. Persistent inline feedback remains accessible. Each tool owns notification invalidation; presentation and timing are shared.
Accept one complete strict JSON value, including scalars. Blank: localized enter-input message.
Reject comments, trailing commas, multiple roots, invalid syntax.
Use native JSON.parse for validation only; discard parsed value.
Scan original text to change whitespace outside strings. Preserve numeric literals, member order, duplicate keys, escapes.
Track strings/backslashes/depth. Ignore braces inside strings. Keep empty containers compact.
Emit LF outside strings; no trailing newline. Check bounds before parsing and during output.
Failure: stable localized error code, input retained, output cleared.
Do not depend on browser-specific parse-error wording/line/column.

| Fixture | Required result |
|---|---|
| {"a":[1,true,null]} | Valid two-space formatting; values unchanged |
| { "a" : [1, true, null] } | Minify to {"a":[1,true,null]} |
| 9007199254740993 | Preserve every digit |
| {"v":1e+03,"z":-0} | Preserve literals |
| {"2":"b","1":"a"} | Preserve order |
| {"a":1,"a":2} | Preserve both tokens |
| Escaped quotes/backslashes/braces/\u0061 | Preserve string tokens |
| {"a":1,}, comments, two roots | Error; no output |
| Input/depth/output beyond bound | Localized limit error; no partial output |
| Input/options change | Invalidate output; disable Copy |

Test scalars, empty containers, escapes, exact limits, repeated operations.
Format/Minify results must be idempotent.
[JSON.parse precision](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse#the_reviver_parameter).

## Case conversion contract
This contract supersedes the earlier camel/Pascal-only proposal. Pure `convertCase(text, style, options)` supports 16 styles in three visible groups: Writing (5), Fun (4), Developer (7). One selected mode, an optional per-line setting and explicit Convert produce one read-only result while retaining source text.

- Input: 1 MiB UTF-8 before line-ending normalization. Result: 2 MiB UTF-8, including casing expansions. Reject excess without partial output.
- Preview: at most 1,000 LF lines or 16,384 UTF-16 units without splitting a surrogate pair. Copy/Download use the complete result. Download is exact UTF-8 `case-converted.txt`, without a BOM or added newline.
- Unicode-aware naming/acronym boundaries preserve marks, digits and uncased scripts; no normalization, translation or identifier-validity promise. Writing/Fun preserve spacing and punctuation, except CRLF/CR become LF. Reject unpaired surrogates.
- Basic English Title Case uses the documented minor-word list, without named style-guide compliance. Random is decorative; locale/theme changes preserve the current result.
- A lazy module worker processes each click. Edits/options/Sample/Clear/departure terminate work, invalidate output and reject late worker/clipboard feedback. Composition blocks conversion. Text stays in component memory, outside storage, URLs, history payloads and network requests.
- No file import, history, editorial presets, preservation lists, embed builder or backend in this release.

Processor checks: `node --test tests/case-converter.spec.js`. UI checks: `npm run build:tools`, then `npm run test:tools:browser -- case-converter.e2e.js`. Maintenance requires mode registry/rules, both locales, processor fixtures and browser selection checks to change together. Limit/preview changes require exact-boundary and complete-export checks.

## Conditional backend
Previous proposal: one services/tools-api Go module; cmd/api, internal/httpapi, tool packages.
Use net/http, encoding/json, log/slog, testing/httptest before dependencies.
Reconfirm runtime/version/host in approved service task. No Go pin/service created by current workflow.
Only add server work for secrets, persistence, accounts, or server processing.
Proposed routes: /api/<tool>/... on tools host. Separate API hostname needs explicit CORS.
Each real endpoint first defines method, request/response/error shapes, limits, authentication.
Example error proposal: {"error":{"code":"INVALID_INPUT","message":"..."}}. Frontend maps stable codes to localized text.
Bound bodies/time; validate; cancel superseded requests; server timeouts/graceful shutdown.
JSON errors for invalid request, limits, unknown API, method, internal failure.
No secrets/internal details/user editor content in responses or logs.
Add authorization for protected data/operations. Choose database only when persistence is required.
Split services only for different runtime, isolation, or scaling needs.
[Go layout](https://go.dev/doc/modules/layout), [HTTP](https://pkg.go.dev/net/http), [handler tests](https://pkg.go.dev/net/http/httptest).

## Hosting and acceptance
Routing order: API/proxy -> static assets -> frontend page fallback.
No API backend: explicit API-unavailable response. Missing assets: asset error, not HTML.
Choose HTTPS/subdomain/history-capable tools host; portfolio GitHub Pages remains unchanged.
Frontend VITE_* values are public. Secrets stay server-side.
Keep previews/production separate; retain previous artifacts.
Test navigation/direct URL/refresh/Back/Forward, unknown pages, assets, API errors.
Local unknown-page UI does not prove hosted HTTP 404.
Frontend: pure Node tests, lint, production build, browser. Backend: own tests/vet/format/build/endpoint checks.
Shared lock/config change: check every affected app. Tools-only change must not publish portfolio.
Verify EN/JA/themes/360 px/keyboard/focus/clipboard failure, precision/Unicode/limits/stale-output prevention.
Both first tools must work without backend or processing requests.
Record local/mock/hosted/DNS proof separately. Missing backend checks never count as passed.

[Environment exposure](https://vite.dev/guide/env-and-mode#env-variables), [router hosting](https://router.vuejs.org/guide/essentials/history-mode.html).
