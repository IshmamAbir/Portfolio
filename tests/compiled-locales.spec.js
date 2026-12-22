const assert = require("node:assert/strict");
const { test } = require("node:test");
const { createApp, watch } = require("vue");
const { createI18n } = require("vue-i18n");

test("shared shell labels remain equal in both apps", () => {
  const keys = ["header.home", "header.language", "contact.email", ...["work", "experience", "ai_workbench", "about", "tools", "blog", "contact", "open_menu", "close_menu", "light_mode", "dark_mode", "switch_language", "skip_content", "footer_note", "view_cv", "back_to_top", "cv", "open_pdf", "pdf_error", "close"].map(key => "ui." + key), ...["toggle", "all", "available", "coming-soon"].map(key => "tools_menu." + key)];
  const get = (object, key) => key.split(".").reduce((value, part) => value?.[part], object);
  for (const locale of ["en", "ja"]) {
    const portfolio = require(`../src/locales/${locale}.json`);
    const tools = require(`../apps/tools/src/locales/${locale}.json`);
    for (const key of keys) {
      assert.equal(typeof get(portfolio, key), "string", key);
      assert.equal(get(tools, key), get(portfolio, key), `${locale}: ${key}`);
    }
  }
});

test("build-time messages preserve both languages and plural forms", async () => {
  const { compileMessages } = await import("../scripts/compile-locales.mjs");
  for (const locale of ["en", "ja"]) {
    const source = require(`../src/locales/${locale}.json`);
    const compiled = JSON.parse(compileMessages(source));
    const reference = createI18n({ legacy: false, locale, messages: { [locale]: source } }).global;
    const optimized = createI18n({ legacy: false, locale, messages: { [locale]: compiled } }).global;
    const check = (messages, prefix = "") => {
      for (const [key, value] of Object.entries(messages)) {
        const name = prefix ? `${prefix}.${key}` : key;
        if (typeof value === "object") check(value, name);
        else for (const count of [0, 1, 2, 10]) {
          assert.equal(optimized.t(name, count), reference.t(name, count), `${locale}: ${name} (${count})`);
        }
      }
    };
    check(source);
  }
  assert.throws(() => compileMessages({ invalid: "unclosed {name" }));
});

test("Options API language controls share the global locale and translations", () => {
  const messages = { en: require("../src/locales/en.json"), ja: require("../src/locales/ja.json") };
  const i18n = createI18n({ legacy: false, globalInjection: true, locale: "en", messages });
  const app = createApp({});
  app.use(i18n);
  const globals = app.config.globalProperties;
  const changes = [];
  const stop = watch(() => globals.$i18n.locale, locale => changes.push(locale), { flush: "sync" });
  try {
    globals.$i18n.locale = "ja";
    assert.equal(i18n.global.locale.value, "ja");
    assert.equal(globals.$t("work.stars", 24), "GitHub\u306e\u30b9\u30bf\u30fc 24\u500b");
    i18n.global.locale.value = "en";
    assert.equal(globals.$i18n.locale, "en");
    assert.equal(globals.$t("work.stars", 1), "1 GitHub star");
    assert.deepEqual(changes, ["ja", "en"]);
  } finally {
    stop();
    i18n.dispose();
  }
});
