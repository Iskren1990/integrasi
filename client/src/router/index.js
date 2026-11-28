import {
  createMemoryHistory,
  createWebHistory,
  createRouter,
} from "vue-router";
import {
  bundleFor,
  defaultLocale,
  localeList,
  localizedPath,
  seoTitle,
} from "../config/content";
import routeTable from "@content/routes.json";
import HomeView from "../views/HomeView.vue";
import ContentView from "../views/ContentView.vue";
import StandardsView from "../views/StandardsView.vue";
import ContractorsView from "../views/ContractorsView.vue";
import ContractorCategoryView from "../views/ContractorCategoryView.vue";
import ContactView from "../views/ContactView.vue";
import NewsView from "../views/NewsView.vue";
import NotFoundView from "../views/NotFoundView.vue";

const viewByKey = {
  home: HomeView,
  about: ContentView,
  certification: ContentView,
  procedure: ContentView,
  whyUsCert: ContentView,
  consultation: ContentView,
  whatIsMs: ContentView,
  managingSystems: ContentView,
  integration: ContentView,
  internalAudit: ContentView,
  rework: ContentView,
  whyConsulting: ContentView,
  privacy: ContentView,
  standards: StandardsView,
  contractors: ContractorsView,
  "contractor-category": ContractorCategoryView,
  contact: ContactView,
  news: NewsView,
};

const contentKeys = new Set([
  "about",
  "certification",
  "procedure",
  "whyUsCert",
  "consultation",
  "whatIsMs",
  "managingSystems",
  "integration",
  "internalAudit",
  "rework",
  "whyConsulting",
  "privacy",
]);

function metaFor(locale, pageKey) {
  const { site, pages, standards, news } = bundleFor(locale);
  let title = site.defaultTitle;
  let description = site.defaultDescription;
  if (pageKey === "home") {
    title = null;
    description = site.home.description;
  } else if (pageKey === "standards") {
    title = standards.title;
    description = standards.description;
  } else if (pageKey === "contractors" || pageKey === "contractor-category") {
    title = site.contractorIntro.title;
    description = site.contractorIntro.description;
  } else if (pageKey === "contact") {
    title = site.contact.title;
    description = site.contact.description;
  } else if (pageKey === "news") {
    title = news.title;
    description = news.description;
  } else if (pages[pageKey]) {
    title = pages[pageKey].title;
    description = pages[pageKey].description;
  }
  return {
    locale,
    pageKey,
    title: seoTitle(title, locale),
    description: description || site.defaultDescription,
  };
}

function buildRoutes() {
  const routes = [];
  localeList.forEach((loc) => {
    const locale = loc.code;
    Object.keys(routeTable).forEach((pageKey) => {
      const path = localizedPath(pageKey, locale);
      const component = viewByKey[pageKey];
      if (!component) return;
      const route = {
        path,
        name: `${locale}-${pageKey}`,
        component,
        meta: metaFor(locale, pageKey),
      };
      if (contentKeys.has(pageKey)) {
        route.props = { pageKey };
      }
      routes.push(route);
    });
  });
  localeList
    .slice()
    .sort((a, b) => Number(a.code === defaultLocale) - Number(b.code === defaultLocale))
    .forEach((loc) => {
      const locale = loc.code;
      const prefix = locale === defaultLocale ? "" : `/${locale}`;
      const path = prefix ? `${prefix}/:pathMatch(.*)*` : "/:pathMatch(.*)*";
      const { site } = bundleFor(locale);
      routes.push({
        path,
        name: `${locale}-not-found`,
        component: NotFoundView,
        meta: {
          locale,
          pageKey: "not-found",
          title: seoTitle(site.ui.notFoundTitle, locale),
          description: site.ui.notFoundBody,
        },
      });
    });
  return routes;
}

export function createAppRouter() {
  return createRouter({
    history: import.meta.env.SSR ? createMemoryHistory() : createWebHistory(),
    routes: buildRoutes(),
    scrollBehavior() {
      return { top: 0 };
    },
  });
}
