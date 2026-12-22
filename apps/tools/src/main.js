import { createApp } from "vue";
import { createI18n } from "vue-i18n";
import App from "./App.vue";
import router from "./router";
import vuetify from "./plugins/vuetify";
import en from "./locales/en.json";
import ja from "./locales/ja.json";
import { initialLocale } from "./includes/preferences";
import "./assets/site.css";

const i18n = createI18n({ legacy: false, globalInjection: true, locale: initialLocale(), fallbackLocale: "en", messages: { en, ja } });
createApp(App).use(router).use(i18n).use(vuetify).mount("#app");
