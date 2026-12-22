# Tools design proposal

Date: 2026-12-05. Directory rollout updated: 2026-12-21.
Status: DIRECTORY IMPLEMENTED LOCALLY. The independent tools directory and portfolio menu are implemented in source. The JSON Formatter and Case Converter processors, API, hosting, and publication remain unimplemented or unverified.

The directory-first implementation supersedes the initial route/menu rollout below: two Coming soon cards, up to four header shortcuts, and a separate GitHub Pages publishing repository. See [current setup and launch steps](tools-deployment.md). The processor contracts below remain a future proposal.
Processor/backend sections remain product proposals and do not authorize installation or deployment. The directory's current architecture and checks are recorded in the linked setup guide.

## Application boundaries
- Portfolio stays repository root, base /Portfolio/.
- Separate apps/tools frontend; tools subdomain root base /.
- Current routes: directory / and unknown-page view. /json-formatter and /case-converter are deferred feature routes.
- Selected target: tools.example-portfolio.com on a separate GitHub Pages repository. Domain access and hosted behavior remain unverified.
- Own build/deployment per app. Keep portfolio commands/output unchanged.
- Workspaces ["apps/*"]; one npm lockfile; private tools package with explicit ESM type.
- Each app declares complete dependencies even when hoisted.
- Proposed tools paths: src/features/json-formatter/{JsonFormatterView.vue,formatter.js}; src/features/case-converter/{CaseConverterView.vue,converter.js}.
- Own router/locales/plugins/common controls/tests. Create models/services/stores only for actual use.
- Lazy views; pure processors. No portfolio-component imports. Shared package only after both apps need it.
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
- Proposed limits: 1 MiB UTF-8 input; 4 MiB output; JSON depth 128 containers.
- One configuration owns limits. Reject; do not truncate.
- Enforce depth/output while scanning. Measure desktop/mobile before increasing limits.
- Limits are design choices, not measured performance claims.

## JSON contract
Pure formatJson(text, {mode}); Format two spaces; Minify; Copy; Clear.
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
Pure convertCase(text, style), styles camel/pascal. Explicit Convert; separate outputs/Copy.
- Separators: outside Unicode Letter/Mark/Number, including emoji/format characters.
- Preserve combining marks; no transliteration/normalization.
- Split lowercase/digit -> uppercase.
- Split acronym before final capital that starts a lowercase word.
- Keep digit runs attached. Native locale-independent lowercase.
- Capitalize first Unicode code point of later camel words/all Pascal words; preserve remainder.
- Keep leading digits and uncased scripts. No uncased-language word segmentation.
- Output is not a programming-language identifier guarantee.
- Blank/separator-only: empty, Copy disabled. Unknown style: processing error.
- Apply shared input/output bounds.

| Input | camel | Pascal |
|---|---|---|
| hello world | helloWorld | HelloWorld |
| hello_world-test | helloWorldTest | HelloWorldTest |
| hello💡world | helloWorld | HelloWorld |
| XMLHttpRequest | xmlHttpRequest | XmlHttpRequest |
| HTTP2Server | http2Server | Http2Server |
| 123 hello | 123Hello | 123Hello |
| École CLIENT | écoleClient | ÉcoleClient |
| 日本語 テスト | 日本語テスト | 日本語テスト |
| Empty / ---___ | Empty | Empty |

Test combining marks, repeated separators, existing casing, whitespace, digit/acronym boundaries.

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
