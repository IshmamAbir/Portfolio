# JSON Formatter

Updated: 2026-12-23. This guide describes the current source implementation.
Hosted behavior and CI results have not been verified by this documentation update.

JSON Formatter runs in the separate `apps/tools/` application at
`/json-formatter` and `/json-formatter/`. The tools base is `/`; the portfolio
base remains `/Portfolio/`. The shared catalog currently marks JSON Formatter
`available`, with path `/json-formatter/`. Case Converter remains `coming-soon`.
These source settings do not establish hosted availability. The portfolio's
production `toolsUrl` is still empty.

## Actions and state

| Action | Behavior |
| --- | --- |
| Format | Format with two spaces by default; four spaces or a tab can be selected. |
| Minify | Remove JSON whitespace outside strings. |
| Validate | Check syntax without changing input; clear any earlier output. |
| Copy | Copy the complete current successful result, including content omitted from the preview. |
| Download | Save the complete exact result as `formatted.json` or `minified.json`, in UTF-8 without a BOM. |
| Open file | Read one local file as strict UTF-8; populate input without automatically processing it. |
| Sample | Replace input with a bundled example and clear the earlier result. |
| Clear | Empty editors/messages/file selection, restore two-space indentation, release pending downloads, and focus input. |

Input, indentation, Sample, and successful file changes invalidate the previous
result and disable Copy/Download until another transform succeeds. File loading
disables processing controls; a failed read preserves the previous input/result.
Picker cancellation changes no content. Locale/theme changes retain editor data.
Route departure, page lifecycle cleanup, and reload discard editor state.

## JSON contract and limits

Accept exactly one strict JSON value, including scalar roots. Reject comments,
trailing commas, multiple roots, blank input, a leading BOM, and invalid syntax.
Validation checks syntax; it does not validate a schema or reject duplicate keys.

Native `JSON.parse` is used only for validation. Formatting scans the original
tokens, preserving number spelling and precision, member order, duplicate keys,
and string escapes. For example, `9007199254740993`, `1e+03`, `-0`, and both
members in `{"a":1,"a":2}` retain their source spelling. Only space, tab, CR,
and LF outside strings may change. Formatting emits LF with no trailing newline;
empty containers stay compact. Literal unpaired UTF-16 surrogates are rejected;
valid JSON escapes such as `\uDEAD` retain their spelling.

| Limit | Inclusive maximum |
| --- | ---: |
| Input | 1,048,576 UTF-8 bytes (1 MiB) |
| Complete result | 4,194,304 UTF-8 bytes (4 MiB) |
| Nested containers | 128; a root container has depth one |
| Visible result preview | 1,000 lines or 16,384 UTF-16 code units, whichever is reached first |

`JSON_LIMITS` and `JSON_PREVIEW_LIMITS` in the processor own these values.
Reject input/depth/output overflow without returning partial output. The preview
may be shorter than the complete output and never splits a surrogate pair. Its
notice explains that Copy/Download include everything; byte counts describe the
complete result. A preview is not guaranteed to be a complete JSON document.

## Implementation map

| File | Responsibility |
| --- | --- |
| [JsonFormatterView.vue](../apps/tools/src/features/json-formatter/JsonFormatterView.vue) | Options API editor state, actions, revision guards, files, exports and localized feedback. |
| [formatter.js](../apps/tools/src/features/json-formatter/formatter.js) | Pure validation, token-preserving output, limits and bounded preview. |
| [formatter.worker.js](../apps/tools/src/features/json-formatter/formatter.worker.js) | Native module worker for explicit processing actions. |
| [files.js](../apps/tools/src/features/json-formatter/files.js) | Size checks and strict UTF-8 decoding. |
| [ToolToast.vue](../apps/tools/src/components/ToolToast.vue) | Shared visual notification design for tools. |
| [router/index.js](../apps/tools/src/router/index.js) | Feature route, destination focus and scrolling. The formatter is currently directly imported. |
| [postbuild.cjs](../apps/tools/scripts/postbuild.cjs) | Static `/json-formatter/index.html` with feature metadata. |

The pure functions are `validateJson(text)` and
`formatJson(text, { mode = 'format', indent = '2' } = {})`. Successful validation
returns `{ ok: true, inputBytes }`. A successful transform also returns `output`,
`outputBytes`, `outputLines`, `preview`, and `previewTruncated`. Failures return
`{ ok: false, error: { code, ...parameters } }` without source text or native
exception details. The worker receives `{ id, text, mode, indent }` and returns
`{ id, result }`.

Processor codes: `EMPTY_INPUT`, `INVALID_JSON`, `INPUT_TOO_LARGE`,
`OUTPUT_TOO_LARGE`, `MAX_DEPTH_EXCEEDED`, and `INVALID_OPTIONS`.
File codes: `FILE_TOO_LARGE`, `FILE_READ_FAILED`, and `INVALID_UTF8`.
The view also handles worker/clipboard failures with existing EN/JA keys.

A lazy-created worker keeps processing off the main thread. Clear, edits,
indentation, Sample, file selection, and departure cancel active processing.
Revision/request guards reject stale worker, file and clipboard completions.
Worker failures retain input and allow retry. File size is checked before reading
and after decoding; `TextDecoder` uses `fatal: true` and retains a leading BOM so
explicit JSON validation can reject it. Object URLs are revoked after download
delivery and during cleanup.

## Feedback and reusable toast

Copy success, Minify success, valid JSON, and all reported errors show a toast at
the top right. It closes after three seconds. A new notification replaces the
previous one and restarts the timeout, including an identical repeated message.
Editing/reset/departure removes stale feedback. Progress, Format success, and
file-open success remain inline.

Inline status/alert regions remain available after the toast closes. The visual
duplicate is hidden from assistive technology and has no controls or focus
changes. Surface/text colors follow the theme; success/error uses a colored
edge. Text wraps within mobile viewports. Successful Validate marks input valid;
processor validation/limit failures mark it invalid. Worker failures leave
validity neutral. Editing clears those validity indicators.

Other tools can register `ToolToast` and bind `:notification="notification"`.
Supply a fresh object for every result, even repeated identical messages:

```javascript
this.notification = { key: 'feature.messages.COPIED', params: {}, tone: 'success' };
// Errors use tone: 'error'; reset with this.notification = null.
```

Use matching EN/JA keys and keep a persistent accessible status/alert region in
the owning tool. The shared component owns presentation and timeout; each tool
owns when its notifications become stale.

## Privacy and accessibility

Processing and file reads stay in the browser. Editor content and filenames are
not put in storage, URLs, router history, logs or network requests. Only the
guarded theme/locale preferences persist. Render JSON as textarea text; never
use executable HTML previews, resource fetching, `eval`, or `v-html` for it.

Editors have labels and native selection/scrolling. Tab moves keyboard focus
normally. Toolbars wrap, editors stack below 960px, and reduced motion is
respected. Clipboard failure preserves the result; when only a preview is
visible, the error recommends Download for the complete result.

## Verification and history

Run with the repository's installed, pinned toolchain; no new packages are needed:

```text
npm run dev:tools
node --test tests/json-formatter.spec.js tests/json-formatter-files.spec.js
npm test
npm run test:tools
npm run lint:check
npm run build:tools
node node_modules/playwright/cli.js test --config apps/tools/playwright.config.mjs --grep formatter
```

Browser checks require a current tools production build. Use `npm.cmd` if
PowerShell blocks `npm.ps1`. Browser artifacts belong under `output/playwright/`.
Run the repository security gate and applicable full regressions for source
changes. The [deployment guide](tools-deployment.md) retains dated implementation,
performance and verification records, including the worker/preview and toast
changes. Those are historical results, not fresh execution by this guide.

Maintain fixtures for source fidelity, exact byte/depth/preview limits, strict
UTF-8, file/worker/clipboard races, cancellation, safe rendering, exact exports,
privacy and route reset. Browser coverage includes EN/JA, both themes, mobile/
desktop/intermediate widths, keyboard/focus, toast timing/replacement/cleanup,
and shell/CV behavior. Clipboard failures, delayed operations, CPU throttling,
page lifecycle events and advanced clocks are controlled test conditions; they
do not establish real-device or manual assistive-technology results.

The [reference analysis](json-formatter-reference-analysis.md) preserves the
initial static research and its limits. JSONC/JSON5, repair, schema validation,
sorting, alternate views, history, sharing, URL imports, accounts and a backend
remain outside the implemented formatter.

Before claiming verified production availability, record the intended source
SHA, CI/CodeQL, deployed artifact, hosted redirects/direct refresh/404/assets/
worker/CV behavior, and a performance acceptance decision. Desktop emulation
does not establish maximum-size support on actual mobile devices. Changing
portfolio navigation, indexing, versions or publishing remains a separate action.
