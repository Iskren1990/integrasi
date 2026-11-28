import { renderToString } from "vue/server-renderer";
import { createApp } from "./main";
import { resolveSeo, buildHead } from "./config/seo";

export async function render(url, siteUrl) {
  const { app, router } = createApp();
  await router.push(url);
  await router.isReady();

  const ctx = {};
  const html = await renderToString(app, ctx);
  const route = router.currentRoute.value;
  const seo = resolveSeo(route, siteUrl);
  const head = buildHead(seo);

  return { html, head, status: seo.status, lang: seo.lang };
}
