import { JSON_LIMITS } from "./formatter.js";

export async function readJsonFile(file) {
  const failure = code => ({ ok: false, error: { code } });
  if (file.size > JSON_LIMITS.inputBytes) return failure("FILE_TOO_LARGE");
  let buffer;
  try { buffer = await file.arrayBuffer(); } catch { return failure("FILE_READ_FAILED"); }
  if (buffer.byteLength > JSON_LIMITS.inputBytes) return failure("FILE_TOO_LARGE");
  let text;
  try { text = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(buffer); }
  catch { return failure("INVALID_UTF8"); }
  if (text.length > JSON_LIMITS.inputBytes || new TextEncoder().encode(text).length > JSON_LIMITS.inputBytes) return failure("FILE_TOO_LARGE");
  return { ok: true, text };
}
