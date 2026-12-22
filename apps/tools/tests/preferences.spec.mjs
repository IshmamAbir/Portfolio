import assert from "node:assert/strict";
import { test } from "node:test";
import { initialLocale, initialTheme, savePreference } from "../src/includes/preferences.js";

function globalValue(t, name, descriptor) {
  const original = Object.getOwnPropertyDescriptor(globalThis, name);
  Object.defineProperty(globalThis, name, { configurable: true, ...descriptor });
  t.after(() => original ? Object.defineProperty(globalThis, name, original) : delete globalThis[name]);
}

test("tools preferences use their own keys and validate saved values", t => {
  const values = new Map([["tools-locale", "ja"], ["portfolio-theme", "dark"]]);
  globalValue(t, "navigator", { value: { language: "en-US" } });
  globalValue(t, "localStorage", { value: { getItem: key => values.get(key), setItem: (key, value) => values.set(key, value) } });
  assert.equal(initialLocale(), "ja");
  assert.equal(initialTheme(), "light");
  savePreference("tools-theme", "dark");
  assert.equal(initialTheme(), "dark");
  values.set("tools-locale", "fr");
  assert.equal(initialLocale(), "en");
  values.set("tools-theme", "sepia");
  assert.equal(initialTheme(), "light");
});

test("blocked storage preserves browser locale and light theme without throwing", t => {
  globalValue(t, "navigator", { value: { languages: ["ja-JP"] } });
  globalValue(t, "localStorage", { get() { throw new Error("blocked"); } });
  assert.equal(initialLocale(), "ja");
  assert.equal(initialTheme(), "light");
  assert.doesNotThrow(() => savePreference("tools-locale", "en"));
});
