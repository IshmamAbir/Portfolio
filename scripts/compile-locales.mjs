/**
 * Compiles English/Japanese translations during production builds. This module
 * exports a Vite plugin used by vite.config.mjs; it is not a standalone command.
 *
 * compileMessages() recursively converts message strings into compact Vue I18n
 * syntax trees and returns their JSON representation, preserving nested keys.
 * Invalid message syntax fails the build. compiledLocales() applies this only
 * to src/locales/en.json and ja.json, replacing their module output in memory
 * so the browser can use precompiled messages. Source JSON files are unchanged,
 * and development builds are unaffected.
 */
import { readFileSync } from "node:fs";
import { baseCompile } from "@intlify/message-compiler";

function compileMessages(messages) {
  if (typeof messages === "string") {
    return JSON.stringify(baseCompile(messages, {
      jit: true,
      minify: true,
      location: false,
      onError(error) { throw error; },
    }).ast);
  }
  return `{${Object.entries(messages).map(([key, value]) =>
    `${JSON.stringify(key)}:${compileMessages(value)}`).join(",")}}`;
}

function compiledLocales() {
  return {
    name: "portfolio-compiled-locales",
    apply: "build",
    enforce: "post",
    transform(code, id) {
      if (!/\/src\/locales\/(en|ja)\.json$/.test(id)) return;
      return {
        code: `export default ${compileMessages(JSON.parse(readFileSync(id, "utf8")))};`,
        map: null,
      };
    },
  };
}

export { compileMessages, compiledLocales };
