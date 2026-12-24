import { convertCase } from "./converter.js";
self.onmessage = ({ data: { id, text, style, perLine } }) => {
  self.postMessage({ id, result: convertCase(text, style, { perLine }) });
};
