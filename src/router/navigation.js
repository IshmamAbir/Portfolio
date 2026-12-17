import { nextTick } from "vue";

export function redirectProfileAnchors(to) {
  if (to.name === "home" && ["#about", "#skills", "#educations"].includes(to.hash)) {
    return { name: "about", hash: to.hash, query: to.query, replace: true };
  }
}

export async function scrollBehavior(to, from, savedPosition) {
  if (savedPosition) return savedPosition;
  if (!to.hash && from.matched?.length === 0) return { top: 0 };

  // Let the route render and the mobile dialog restore its activator first.
  await nextTick();
  await nextTick();
  const target = to.hash
    ? document.getElementById(to.hash.slice(1))
    : document.querySelector("main");
  if (!target) return { top: 0 };

  const heading = target.querySelector("h1, h2, h3") || target;
  heading.setAttribute("tabindex", "-1");
  heading.focus({ preventScroll: true });
  if (!to.hash) return { top: 0 };

  const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const headerHeight = document.querySelector(".site-header")?.getBoundingClientRect().height || 0;
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  return { el: target, top: Math.max(padding, headerHeight), behavior };
}
