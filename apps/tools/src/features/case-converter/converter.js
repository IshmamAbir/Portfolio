export const CASE_LIMITS = Object.freeze({ inputBytes: 1048576, outputBytes: 2097152 });
export const CASE_PREVIEW_LIMITS = Object.freeze({ lines: 1000, characters: 16384 });
export const CASE_MODES = Object.freeze(Object.entries({
  writing: ["upper", "lower", "sentence", "capitalized", "title"],
  fun: ["alternating", "inverse", "random", "smallcaps"],
  developer: ["camel", "pascal", "snake", "constant", "kebab", "train", "dot"],
}).flatMap(([group, ids]) => ids.map(id => Object.freeze({ id, group, labelKey: `case_converter.modes.${id}` }))));

const encoder = new TextEncoder();
class ConversionFailure extends Error {
  constructor(code, limitBytes) { super(code); this.code = code; this.limitBytes = limitBytes; }
}
const failure = (code, parameters = {}) => ({ ok: false, error: { code, ...parameters } });
const minorWords = new Set("a an and as at but by for from in nor of on or per the to via vs with".split(" "));
const smallcaps = [..."ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘqʀsᴛᴜᴠᴡxʏᴢ"];
const isCased = char => char.toLowerCase() !== char.toUpperCase();
const isUpper = char => /[\p{Lu}\p{Lt}]/u.test(char);
const isLowerOrDigit = char => /[\p{Ll}\p{N}]/u.test(char);
const capitalize = text => {
  const first = String.fromCodePoint(text.codePointAt(0));
  return first.toUpperCase() + text.slice(first.length);
};
function capitalizeCased(text) {
  let offset = 0;
  for (const char of text) {
    if (isCased(char)) return text.slice(0, offset) + char.toUpperCase() + text.slice(offset + char.length);
    offset += char.length;
  }
  return text;
}

function writing(text, style, append) {
  const lower = text.toLowerCase();
  if (style === "upper" || style === "lower") { append(style === "upper" ? text.toUpperCase() : lower); return; }
  if (style === "sentence") {
    let start = 0;
    for (const boundary of lower.matchAll(/[.!?。！？]+["'”’)\]」』]*|\n/gu)) {
      const end = boundary.index + boundary[0].length;
      // Check following whitespace outside the regex to avoid retrying long runs.
      if (boundary[0] !== "\n" && end < lower.length && !/\s/u.test(lower[end])) continue;
      append(capitalizeCased(lower.slice(start, end)));
      start = end;
    }
    append(capitalizeCased(lower.slice(start)));
    return;
  }
  // Words retain apostrophes only between letters; separators are emitted verbatim.
  for (const [index, line] of text.split("\n").entries()) {
    if (index) append("\n");
    const words = line.matchAll(/[\p{L}\p{M}\p{N}]+(?:(?<=\p{L})['’](?=\p{L})[\p{L}\p{M}\p{N}]+)*/gu);
    let current = words.next(), start = 0, first = true;
    while (!current.done) {
      const word = current.value, next = words.next();
      const lowerWord = word[0].toLowerCase();
      append(line.slice(start, word.index));
      append(style === "title" && !first && !next.done && minorWords.has(lowerWord) ? lowerWord : capitalizeCased(lowerWord));
      start = word.index + word[0].length;
      first = false;
      current = next;
    }
    append(line.slice(start));
  }
}

function developer(text, style, append) {
  let count = 0;
  const token = raw => {
    const lower = raw.toLowerCase();
    if (count) append(({ snake: "_", constant: "_", kebab: "-", train: "-", dot: "." })[style] || "");
    append(style === "constant" ? lower.toUpperCase() : ["pascal", "train"].includes(style) || (style === "camel" && count) ? capitalize(lower) : lower);
    count++;
  };
  for (const match of text.matchAll(/[\p{L}\p{M}\p{N}]+/gu)) {
    const run = match[0];
    // Look one base ahead, keeping attached marks with their original base.
    const bases = run.matchAll(/\P{M}\p{M}*|\p{M}+/gu);
    let current = bases.next(), previous = "", start = 0;
    while (!current.done) {
      const cluster = current.value, next = bases.next();
      const base = String.fromCodePoint(cluster[0].codePointAt(0)), following = next.done ? "" : String.fromCodePoint(next.value[0].codePointAt(0));
      if (cluster.index > start && isUpper(base) && (isLowerOrDigit(previous) || (isUpper(previous) && /\p{Ll}/u.test(following)))) {
        token(run.slice(start, cluster.index));
        start = cluster.index;
      }
      previous = base;
      current = next;
    }
    token(run.slice(start));
  }
}

function fun(text, style, rng, append) {
  let position = 0, buffer = "";
  for (const char of text) {
    let converted = char;
    if (style === "smallcaps") {
      if (/[a-z]/i.test(char)) converted = smallcaps[char.toLowerCase().charCodeAt(0) - 97];
    } else if (!/\p{M}/u.test(char) && isCased(char)) {
      if (style === "inverse") converted = char === char.toUpperCase() ? char.toLowerCase() : char.toUpperCase();
      else {
        const value = style === "random" ? rng() : (position++ % 2);
        if (!Number.isFinite(value) || value < 0 || (style === "random" && value >= 1)) throw new ConversionFailure("INVALID_OPTIONS");
        converted = value < 0.5 ? char.toLowerCase() : char.toUpperCase();
      }
    }
    buffer += converted;
    if (buffer.length >= 4096) { append(buffer); buffer = ""; }
  }
  append(buffer);
}

function previewOf(output) {
  let end = 0, lines = 1;
  for (const char of output) {
    if (end + char.length > CASE_PREVIEW_LIMITS.characters || (char === "\n" && lines === CASE_PREVIEW_LIMITS.lines)) break;
    end += char.length;
    if (char === "\n") lines++;
  }
  return { preview: output.slice(0, end), previewTruncated: end < output.length };
}

export function convertCase(text, style, options = {}) {
  if (typeof text !== "string") return failure("INVALID_INPUT");
  try {
    const mode = CASE_MODES.find(mode => mode.id === style);
    if (!mode || !options || typeof options !== "object" || Array.isArray(options) ||
      (options.perLine !== undefined && typeof options.perLine !== "boolean") ||
      (options.rng !== undefined && typeof options.rng !== "function")) return failure("INVALID_OPTIONS");
    if (text.length > CASE_LIMITS.inputBytes) return failure("INPUT_TOO_LARGE", { limitBytes: CASE_LIMITS.inputBytes });
    if (!text.isWellFormed()) return failure("INVALID_UNICODE");
    const inputBytes = encoder.encode(text).length;
    if (inputBytes > CASE_LIMITS.inputBytes) return failure("INPUT_TOO_LARGE", { limitBytes: CASE_LIMITS.inputBytes });
    const chunks = [];
    let outputBytes = 0;
    const append = chunk => {
      if (!chunk) return;
      outputBytes += encoder.encode(chunk).length;
      if (outputBytes > CASE_LIMITS.outputBytes) throw new ConversionFailure("OUTPUT_TOO_LARGE", CASE_LIMITS.outputBytes);
      chunks.push(chunk);
    };
    if (text.trim()) {
      const normalized = text.replace(/\r\n?/g, "\n");
      const units = options.perLine ? normalized.split("\n") : [normalized];
      units.forEach((unit, index) => {
        if (index) append("\n");
        if (mode.group === "writing") writing(unit, style, append);
        else if (mode.group === "developer") developer(unit, style, append);
        else fun(unit, style, options.rng || Math.random, append);
      });
    }
    const output = chunks.join("");
    return { ok: true, output, ...previewOf(output), inputBytes, outputBytes };
  } catch (error) {
    return error instanceof ConversionFailure ? failure(error.code, error.limitBytes ? { limitBytes: error.limitBytes } : {}) : failure("PROCESSING_FAILED");
  }
}
