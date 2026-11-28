import { createApp } from "./main";
import { resolveSeo, applySeoToDocument } from "./config/seo";

const { app, router } = createApp();
const siteUrl = window.location.origin;

function applyHead(route) {
  applySeoToDocument(resolveSeo(route, siteUrl));
}

router.afterEach((to) => {
  applyHead(to);
});

function dropSsrCssLinks() {
  if (!import.meta.env.DEV) return;
  if (!document.querySelectorAll("style[data-vite-dev-id]").length) return;
  document.querySelectorAll("link[data-ssr-css]").forEach((el) => el.remove());
}

router.isReady().then(() => {
  applyHead(router.currentRoute.value);
  app.mount("#app");
  dropSsrCssLinks();
});
