// Original 24x24 SVG glyphs; no icon font or network dependency.
const braces = "M9 3H6V9L3 12L6 15V21H9V19H8V14L6 12L8 10V5H9ZM15 3V5H16V10L18 12L16 14V19H15V21H18V15L21 12L18 9V3Z";
const text = "M3 5V8H5V7H8V19H10V7H13V8H15V5ZM15 12V14H18V19H20V14H23V12Z";

export const toolCatalog = Object.freeze([
  {
    id: "json-formatter",
    name: { en: "JSON Formatter", ja: "JSON\u6574\u5f62\u30c4\u30fc\u30eb" },
    description: { en: "Format and minify JSON.", ja: "JSON\u3092\u898b\u3084\u3059\u304f\u6574\u3048\u305f\u308a\u3001\u77ed\u304f\u3057\u305f\u308a\u3057\u307e\u3059\u3002" },
    iconPath: braces, status: "available", path: "/json-formatter/",
  },
  {
    id: "case-converter",
    name: { en: "Case Converter", ja: "\u6587\u5b57\u5909\u63db\u30c4\u30fc\u30eb" },
    description: { en: "Convert text to camelCase or PascalCase.", ja: "\u6587\u5b57\u3092camelCase\u3084PascalCase\u306b\u5909\u63db\u3057\u307e\u3059\u3002" },
    iconPath: text, status: "coming-soon", path: null,
  },
].map(tool => Object.freeze({ ...tool, name: Object.freeze(tool.name), description: Object.freeze(tool.description) })));

export function toolHref(tool, origin) {
  return new URL(tool.status === "available" ? tool.path : "/#" + tool.id, origin).href;
}

export function toolShortcuts(catalog = toolCatalog) { return catalog.slice(0, 4); }
