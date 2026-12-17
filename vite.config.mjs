import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// https://github.com/vuetifyjs/vuetify-loader/tree/next/packages/vite-plugin
import vuetify from "vite-plugin-vuetify";
import { compiledLocales } from "./scripts/compile-locales.mjs";

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: "/Portfolio/",
  plugins: [vue(), vuetify({ autoImport: true, styles: { configFile: "src/styles/settings.scss" } }), compiledLocales()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      ...(command === "build" ? { "vue-i18n": "vue-i18n/dist/vue-i18n.runtime.esm-bundler.js" } : {}),
    },
  },
  define: {
    __VUE_I18N_FULL_INSTALL__: false,
    __VUE_I18N_LEGACY_API__: false,
    __INTLIFY_DROP_MESSAGE_COMPILER__: command === "build",
  },
  build: {
    rolldownOptions: {
      output: {
        // Keep stable runtimes separate while optional UI stays lazy.
        codeSplitting: {
          groups: [
            { name: "vue", test: /node_modules[\\/](?:@vue|vue|vue-router|pinia)[\\/]/ },
            { name: "i18n", test: /node_modules[\\/](?:@intlify|vue-i18n)[\\/]/ },
          ],
        },
      },
    },
  },
}));
