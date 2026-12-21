const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");

const source = readFileSync(join(__dirname, "../src/includes/preferences.js"), "utf8");
const preferences = import(`data:text/javascript;base64,${Buffer.from(source).toString("base64")}`);

function replaceGlobal(t, name, value) {
  const original = Object.getOwnPropertyDescriptor(globalThis, name);
  Object.defineProperty(globalThis, name, { value, configurable: true });
  t.after(() => {
    if (original) Object.defineProperty(globalThis, name, original);
    else delete globalThis[name];
  });
}

test("preferences validate saved values and prioritize the chosen language", async (t) => {
  const { initialTheme, initialLocale, savePreference } = await preferences;
  const values = new Map();
  const browser = { languages: ["ja-JP"] };
  replaceGlobal(t, "navigator", browser);
  replaceGlobal(t, "localStorage", {
    getItem: (key) => values.get(key),
    setItem: (key, value) => values.set(key, value),
  });
  assert.equal(initialTheme(), "light");
  assert.equal(initialLocale(), "ja");
  savePreference("portfolio-theme", "dark");
  savePreference("portfolio-locale", "en");
  assert.equal(initialTheme(), "dark");
  assert.equal(initialLocale(), "en");
  values.set("portfolio-theme", "sepia");
  values.set("portfolio-locale", "fr");
  assert.equal(initialTheme(), "light");
  assert.equal(initialLocale(), "ja");
  browser.languages = ["fr-FR"];
  assert.equal(initialLocale(), "en");
  browser.languages = [];
  browser.language = "ja-JP";
  assert.equal(initialLocale(), "ja");
});

test("profile language defaults to Go and restores only supported values", async (t) => {
  const { initialProfileLanguage, savePreference } = await preferences;
  const values = new Map([["portfolio-locale", "ja"], ["portfolio-theme", "dark"]]);
  let writes = 0;
  replaceGlobal(t, "localStorage", {
    getItem: key => values.get(key),
    setItem: (key, value) => { writes++; values.set(key, value); },
  });
  assert.equal(initialProfileLanguage(), "go");
  assert.equal(writes, 0);
  for (const value of ["go", "java"]) {
    savePreference("portfolio-profile-language", value);
    assert.equal(initialProfileLanguage(), value);
  }
  for (const value of ["", "python", "JAVA", "null"]) {
    values.set("portfolio-profile-language", value);
    assert.equal(initialProfileLanguage(), "go");
  }
  assert.equal(values.get("portfolio-locale"), "ja");
  assert.equal(values.get("portfolio-theme"), "dark");
});

test("unavailable browser storage preserves defaults without throwing", async (t) => {
  const { initialTheme, initialLocale, initialProfileLanguage, readPreference, savePreference } = await preferences;
  replaceGlobal(t, "navigator", { languages: ["ja-JP"] });
  replaceGlobal(t, "localStorage", undefined);
  assert.equal(initialProfileLanguage(), "go");
  assert.doesNotThrow(() => savePreference("portfolio-profile-language", "java"));
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    get() { throw new Error("Storage is blocked"); },
  });
  assert.equal(initialTheme(), "light");
  assert.equal(initialLocale(), "ja");
  assert.equal(initialProfileLanguage(), "go");
  assert.doesNotThrow(() => savePreference("portfolio-profile-language", "java"));
  assert.equal(readPreference("anything", ["en"], "en"), "en");
  assert.doesNotThrow(() => savePreference("portfolio-theme", "dark"));
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem() { throw new Error("Storage read failed"); },
      setItem() { throw new Error("Storage write failed"); },
    },
  });
  assert.equal(initialTheme(), "light");
  assert.doesNotThrow(() => savePreference("portfolio-locale", "en"));
  assert.equal(initialProfileLanguage(), "go");
  assert.doesNotThrow(() => savePreference("portfolio-profile-language", "java"));
});
