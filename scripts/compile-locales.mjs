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
