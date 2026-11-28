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

router.isReady().then(() => {
  applyHead(router.currentRoute.value);
  app.mount("#app");
});
