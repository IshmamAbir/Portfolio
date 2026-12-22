import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import pluginVue from "eslint-plugin-vue";
import globals from "globals";

export default defineConfig([
  {
    ignores: [
      "**/node_modules/**",
      "**/dist/**",
      "**/dist-ssr/**",
      "**/coverage/**",
      "**/output/**",
      "**/logs/**",
      "**/*.local",
      "cypress/videos/**",
      "cypress/screenshots/**",
      ".vscode/**",
      ".idea/**",
      ".agent-local/**",
    ],
  },
  {
    files: ["**/*.{js,jsx,cjs,mjs,vue}"],
    extends: [js.configs.recommended, pluginVue.configs["flat/essential"]],
  },
  {
    files: ["src/**/*.{js,jsx,vue}", "apps/*/src/**/*.{js,jsx,vue}", "shared/ui/**/*.{js,vue}"],
    languageOptions: { globals: globals.browser },
    rules: {
      "no-console": ["error", { allow: ["warn", "error"] }],
      "no-restricted-syntax": ["error",
        { selector: "CallExpression[callee.name='defineStore']:not([arguments.1.type='ObjectExpression'])", message: "Use a Pinia Option Store." },
        { selector: "ImportSpecifier[imported.name='defineStore']:not([local.name='defineStore'])", message: "Import defineStore without an alias so store boundaries stay checked." },
        { selector: "ImportDeclaration[source.value='pinia'] > ImportNamespaceSpecifier", message: "Use named Pinia imports." },
        { selector: "ExportDefaultDeclaration > ObjectExpression > Property[key.name='setup']", message: "Use Vue Options API; setup needs an approved architecture change." },
      ],
    },
  },
  {
    files: ["src/**/*.{js,jsx,vue}", "apps/*/src/**/*.{js,jsx,vue}", "shared/ui/**/*.{js,vue}"],
    ignores: ["src/services/**", "apps/*/src/services/**"],
    rules: {
      "no-restricted-globals": ["error", { name: "fetch", message: "Put remote requests in src/services/." }],
      "no-restricted-properties": ["error",
        { object: "globalThis", property: "fetch", message: "Put remote requests in src/services/." },
        { object: "window", property: "fetch", message: "Put remote requests in src/services/." },
      ],
    },
  },
  {
    files: ["src/{model,services}/**/*.js", "apps/*/src/{model,services}/**/*.js"],
    rules: {
      "no-restricted-imports": ["error", { patterns: [{ group: ["@/components/**", "@/views/**", "@/plugins/**", "../components/**", "../views/**", "../plugins/**", "**/*.vue", "vuetify", "vuetify/*"], message: "Models/services must not import presentation code." }] }],
    },
  },
  {
    files: ["scripts/**/*.{js,cjs,mjs}", "tests/**/*.{js,cjs,mjs}", "apps/*/scripts/**/*.{js,cjs,mjs}", "apps/*/tests/**/*.{js,cjs,mjs}", "shared/**/*.mjs", "apps/*/*.mjs", "vite.config.mjs", "eslint.config.mjs", "playwright.config.mjs"],
    languageOptions: { globals: globals.node },
  },
  {
    files: ["tests/**/*.js"],
    languageOptions: { sourceType: "commonjs" },
  },
  {
    files: ["tests/browser/**/*.js"],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
  {
    files: ["apps/*/tests/browser/**/*.js"],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
]);
