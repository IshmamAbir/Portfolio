import { nextTick } from "vue";
import { createRouter, createWebHistory } from "vue-router";
import ToolsDirectoryView from "../views/ToolsDirectoryView.vue";
import JsonFormatterView from "../features/json-formatter/JsonFormatterView.vue";

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", name: "directory", component: ToolsDirectoryView },
    { path: "/json-formatter", name: "json-formatter", component: JsonFormatterView },
    { path: "/case-converter", name: "case-converter", component: () => import("../features/case-converter/CaseConverterView.vue") },
    { path: "/:pathMatch(.*)*", name: "not-found", component: () => import("../views/NotFoundView.vue") },
  ],
  async scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition;
    await nextTick();
    await nextTick();
    const container = to.hash ? document.getElementById(to.hash.slice(1)) : document.querySelector("main");
    const target = container?.matches("h1, h2") ? container : container?.querySelector("h1, h2");
    target?.setAttribute("tabindex", "-1");
    target?.focus({ preventScroll: true });
    return to.hash && target ? { el: target, top: Math.max(96, document.querySelector(".site-header")?.getBoundingClientRect().height || 0), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" } : { top: 0 };
  },
});
