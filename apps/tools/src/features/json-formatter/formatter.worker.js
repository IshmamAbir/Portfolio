import { formatJson, validateJson } from "./formatter.js";

self.onmessage = ({ data: { id, text, mode, indent } }) => {
  const result = mode === "validate" ? validateJson(text) : formatJson(text, { mode, indent });
  self.postMessage({ id, result });
};
