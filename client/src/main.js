import { createSSRApp } from "vue";
import App from "./App.vue";
import { createAppRouter } from "./router";
import { i18nMixin } from "./config/content";
import "./assets/main.css";

export function createApp() {
  const app = createSSRApp(App);
  const router = createAppRouter();
  app.mixin(i18nMixin);
  app.use(router);
  return { app, router };
}
