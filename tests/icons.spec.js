const assert = require("node:assert/strict");
const { test } = require("node:test");
const fs = require("node:fs");
const path = require("node:path");
const icons = require("../src/assets/icons/mdi.json");

test("local SVGs cover every icon in components and portfolio data", () => {
  function check(directory) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const filename = path.join(directory, entry.name);
      if (entry.isDirectory()) check(filename);
      else if (/\.(vue|js|json)$/.test(filename)) {
        for (const [name] of fs.readFileSync(filename, "utf8").matchAll(/\bmdi-[a-z-]+\b/g)) {
          assert.match(icons[name] || "", /^M[\d.-]/, `${filename}: missing SVG for ${name}`);
        }
      }
    }
  }
  check("src/components");
  check("src/data");
});
