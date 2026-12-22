import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vuetify from "vite-plugin-vuetify";
import { compiledLocales } from "../../scripts/compile-locales.mjs";

export default defineConfig({
  base: "/",
  plugins: [vue(), vuetify({ autoImport: true, styles: { configFile: fileURLToPath(new URL("../../src/styles/settings.scss", import.meta.url)) } }), compiledLocales()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)), "@tools": fileURLToPath(new URL("../../shared/tools", import.meta.url)) } },
  define: { __VUE_I18N_FULL_INSTALL__: false, __VUE_I18N_LEGACY_API__: false },
});
