import { createPinia } from "pinia";
import { createApp } from "vue";
import App from "./App.vue";
import i18n from "./includes/i18n";
import vuetify from "./plugins/vuetify";
import router from "./router";
import { useUserStore } from "./stores/user.store";
import "./assets/css/site.css";

const pinia = createPinia();
const app = createApp(App)
  .use(router)
  .use(vuetify)
  .use(i18n)
  .use(pinia);

// Render the initial route and local profile together, without a footer-only frame.
Promise.all([router.isReady(), useUserStore(pinia).fetchUserInfo()])
  .then(() => app.mount("#app"));
