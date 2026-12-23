export const JSON_LIMITS = Object.freeze({ inputBytes: 1048576, outputBytes: 4194304, maxDepth: 128 });
export const JSON_PREVIEW_LIMITS = Object.freeze({ lines: 1000, characters: 16384 });
const encoder = new TextEncoder();
const failure = (code, parameters = {}) => ({ ok: false, error: { code, ...parameters } });
const byteLength = text => /[^\u0000-\u007f]/u.test(text) ? encoder.encode(text).length : text.length; // eslint-disable-line no-control-regex -- UTF-8 ASCII fast path

function preflight(text) {
  if (typeof text !== "string") return failure("INVALID_JSON");
  if (text.length > JSON_LIMITS.inputBytes) return failure("INPUT_TOO_LARGE", { limitBytes: JSON_LIMITS.inputBytes });
  const inputBytes = byteLength(text);
  if (inputBytes > JSON_LIMITS.inputBytes) return failure("INPUT_TOO_LARGE", { limitBytes: JSON_LIMITS.inputBytes });
  if (/^[ \t\r\n]*$/.test(text)) return failure("EMPTY_INPUT");
  let depth = 0, inString = false, escaped = false;
  for (let i = 0; i < text.length; i++) {
    const unit = text.charCodeAt(i);
    if (unit >= 0xd800 && unit <= 0xdbff) {
      const next = text.charCodeAt(i + 1);
      if (!(next >= 0xdc00 && next <= 0xdfff)) return failure("INVALID_JSON");
      i++;
      escaped = false;
      continue;
    }
    if (unit >= 0xdc00 && unit <= 0xdfff) return failure("INVALID_JSON");
    const char = text[i];
    if (inString) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') inString = false;
    } else if (char === '"') inString = true;
    else if (char === "{" || char === "[") {
      if (++depth > JSON_LIMITS.maxDepth) return failure("MAX_DEPTH_EXCEEDED", { maxDepth: JSON_LIMITS.maxDepth });
    } else if (char === "}" || char === "]") depth--;
  }
  try { JSON.parse(text); } catch { return failure("INVALID_JSON"); }
  return { ok: true, inputBytes };
}

export function validateJson(text) { return preflight(text); }

export function formatJson(text, options = {}) {
  if (!options || typeof options !== "object") return failure("INVALID_OPTIONS");
  const { mode = "format", indent = "2" } = options;
  if (!["format", "minify"].includes(mode) || !["2", "4", "tab"].includes(indent)) return failure("INVALID_OPTIONS");
  const checked = preflight(text);
  if (!checked.ok) return checked;
  const unit = indent === "tab" ? "\t" : " ".repeat(Number(indent));
  const chunks = [];
  const previewChunks = [];
  let outputBytes = 0, outputLines = 1, depth = 0, previous = "";
  let previewLength = 0, previewLines = 1, previewStopped = false;
  const append = chunk => {
    if (chunk.length === 0) return true;
    const size = byteLength(chunk);
    if (outputBytes + size > JSON_LIMITS.outputBytes) return false;
    outputBytes += size;
    chunks.push(chunk);
    // Strict JSON tokens contain no literal LF; only generated spacing adds lines.
    const newline = chunk[0] === "\n";
    if (newline) outputLines++;
    if (!previewStopped) {
      if (newline && previewLines === JSON_PREVIEW_LIMITS.lines) previewStopped = true;
      else {
        let length = Math.min(chunk.length, JSON_PREVIEW_LIMITS.characters - previewLength);
        const last = chunk.charCodeAt(length - 1);
        if (length < chunk.length && last >= 0xd800 && last <= 0xdbff) length--;
        if (length > 0) {
          previewChunks.push(chunk.slice(0, length));
          previewLength += length;
          if (newline) previewLines++;
        }
        if (length < chunk.length || previewLength === JSON_PREVIEW_LIMITS.characters) previewStopped = true;
      }
    }
    return true;
  };
  // Validated tokens are copied from the source; parsed values never drive output.
  const tokens = /"(?:\\[\s\S]|[^"\\])*"|[{}[\],:]|[^ \t\r\n{}[\],:]+/g;
  for (const match of text.matchAll(tokens)) {
    const token = match[0];
    let spacing = "";
    if (token === "}" || token === "]") depth--;
    if (mode === "format") {
      const empty = (previous === "{" && token === "}") || (previous === "[" && token === "]");
      if (!empty && (["{", "[", ","].includes(previous) || token === "}" || token === "]")) spacing = "\n" + unit.repeat(depth);
      else if (previous === ":") spacing = " ";
    }
    if (!append(spacing) || !append(token)) return failure("OUTPUT_TOO_LARGE", { limitBytes: JSON_LIMITS.outputBytes });
    if (token === "{" || token === "[") depth++;
    previous = token;
  }
  const output = chunks.join("");
  return { ok: true, output, inputBytes: checked.inputBytes, outputBytes, outputLines,
    preview: previewChunks.join(""), previewTruncated: previewLength < output.length };
}
