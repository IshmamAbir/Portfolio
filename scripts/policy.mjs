import fs from "node:fs";
import path from "node:path";
import { parse } from "vue/compiler-sfc";

export function checkVueSource(source) {
  const { descriptor, errors } = parse(source);
  return [
    ...errors.map(error => String(error.message || error)),
    ...(descriptor.scriptSetup ? ["Use an Options API script; script setup needs an approved architecture change."] : []),
    ...([descriptor.script, descriptor.scriptSetup].some(block => block?.lang && block.lang !== "js") ? ["Application scripts use JavaScript."] : []),
  ];
}

export function compareLocales(english, japanese) {
  const flatten = (value, prefix = "", result = {}) => {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      result[prefix] = "object";
      for (const [key, entry] of Object.entries(value)) flatten(entry, prefix ? `${prefix}.${key}` : key, result);
    } else result[prefix] = typeof value === "string" ? "string" : "invalid";
    return result;
  };
  const en = flatten(english);
  const ja = flatten(japanese);
  return [...new Set([...Object.keys(en), ...Object.keys(ja)])].filter(key => en[key] !== ja[key] || en[key] === "invalid").map(key => `Locale shape differs at ${key || "root"}`);
}

export function checkMarkdownLinks(root, filename, source) {
  const text = source.replace(/^\s*(```|~~~)[^\n]*\n[\s\S]*?^\s*\1[^\n]*$/gm, "");
  const errors = [];
  for (const match of text.matchAll(/!?\[[^\]\n]*\]\(\s*(<[^>]+>|[^\s)]+)(?:\s+"[^"]*")?\s*\)/g)) {
    const href = match[1].replace(/^<|>$/g, "");
    if (/^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(href)) continue;
    const target = decodeURIComponent(href.split("#")[0]);
    if (target && !fs.existsSync(path.resolve(root, path.dirname(filename), target))) errors.push(`${filename}: missing link ${target}`);
  }
  return errors;
}

function filesUnder(directory) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const filename = path.join(directory, entry.name);
    return entry.isDirectory() ? filesUnder(filename) : [filename];
  });
}

export function inspectPolicy(root) {
  const errors = [];
  const sources = [path.join(root, "src"), path.join(root, "apps/tools/src"), path.join(root, "shared/ui")];
  for (const file of sources.flatMap(filesUnder).filter(file => file.endsWith(".vue"))) {
    errors.push(...checkVueSource(fs.readFileSync(file, "utf8")).map(error => `${path.relative(root, file)}: ${error}`));
  }
  const en = JSON.parse(fs.readFileSync(path.join(root, "src/locales/en.json"), "utf8"));
  const ja = JSON.parse(fs.readFileSync(path.join(root, "src/locales/ja.json"), "utf8"));
  errors.push(...compareLocales(en, ja));
  const toolsLocales = path.join(root, "apps/tools/src/locales");
  if (fs.existsSync(toolsLocales)) {
    errors.push(...compareLocales(...["en", "ja"].map(locale => JSON.parse(fs.readFileSync(path.join(toolsLocales, locale + ".json"), "utf8")))).map(error => "Tools: " + error));
  }
  const markdown = [...fs.readdirSync(root).filter(name => name.endsWith(".md")).map(name => path.join(root, name)), ...filesUnder(path.join(root, "docs")).filter(file => file.endsWith(".md"))];
  for (const file of markdown) errors.push(...checkMarkdownLinks(root, path.relative(root, file), fs.readFileSync(file, "utf8")));
  return errors;
}
