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
    ],
  },
  {
    files: ["**/*.{js,jsx,cjs,mjs,vue}"],
    extends: [js.configs.recommended, pluginVue.configs["flat/essential"]],
  },
  {
    files: ["src/**/*.{js,jsx,vue}"],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ["scripts/**/*.{js,cjs,mjs}", "tests/**/*.{js,cjs,mjs}", "vite.config.mjs", "eslint.config.mjs"],
    languageOptions: { globals: globals.node },
  },
  {
    files: ["tests/**/*.js"],
    languageOptions: { sourceType: "commonjs" },
  },
]);
