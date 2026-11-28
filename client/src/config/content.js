import localeConfig from "@content/locales.json";
import routeTable from "@content/routes.json";
import shared from "@content/shared.json";
import bgSite from "@content/bg/site.json";
import bgPages from "@content/bg/pages.json";
import bgStandards from "@content/bg/standards.json";
import bgNews from "@content/bg/news.json";
import enSite from "@content/en/site.json";
import enPages from "@content/en/pages.json";
import enStandards from "@content/en/standards.json";
import enNews from "@content/en/news.json";

export const defaultLocale = localeConfig.defaultLocale;
export const localeList = localeConfig.locales;

function mergeSite(localeSite, ogLocale) {
  return {
    ...shared,
    ...localeSite,
    address: shared.address,
    assets: shared.assets,
    phones: shared.phones,
    seo: {
      locale: ogLocale,
      ogImage: shared.ogImage,
      updatedAt: shared.updatedAt,
    },
  };
}

const bundles = {
  bg: {
    site: mergeSite(bgSite, "bg_BG"),
    pages: bgPages,
    standards: bgStandards,
    news: bgNews,
  },
  en: {
    site: mergeSite(enSite, "en_GB"),
    pages: enPages,
    standards: enStandards,
    news: enNews,
  },
};

export function bundleFor(locale) {
  return bundles[locale] || bundles[defaultLocale];
}

export function localeMeta(locale) {
  return localeList.find((item) => item.code === locale) || localeList[0];
}

export function localizedPath(pageKey, locale, params = {}) {
  const table = routeTable[pageKey];
  if (!table) return locale === defaultLocale ? "/" : `/${locale}`;
  let path = table[locale] || table[defaultLocale];
  Object.entries(params).forEach(([key, value]) => {
    path = path.replace(`:${key}`, value);
  });
  return path;
}

export function pageKeyFromPath(path) {
  const clean = path === "/" ? "/" : path.replace(/\/+$/, "") || "/";
  for (const [key, table] of Object.entries(routeTable)) {
    for (const loc of Object.keys(table)) {
      const pattern = table[loc];
      if (pattern.includes(":")) {
        const re = new RegExp(`^${pattern.replace(/:[^/]+/g, "([^/]+)")}$`);
        if (re.test(clean)) return { pageKey: key, locale: loc };
      } else if (pattern === clean) {
        return { pageKey: key, locale: loc };
      }
    }
  }
  return null;
}

export function alternatePath(route, targetLocale) {
  const pageKey = route.meta && route.meta.pageKey;
  if (!pageKey || pageKey === "not-found") {
    return localizedPath("home", targetLocale);
  }
  const params = {};
  if (route.params && route.params.slug) params.slug = route.params.slug;
  return localizedPath(pageKey, targetLocale, params);
}

export function seoTitle(pageTitle, locale) {
  const site = bundleFor(locale).site;
  if (!pageTitle) return `${site.defaultTitle} - ${site.companyName}`;
  return `${pageTitle} - ${site.companyName}`;
}

export function mapsQuery(locale) {
  const { site } = bundleFor(locale);
  return (site.address && site.address.mapsQuery) || "";
}

export function buildMapsEmbedSrc(locale) {
  const query = mapsQuery(locale);
  if (!query) return "";
  const hl = locale === "en" ? "en" : "bg";
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&hl=${hl}&z=17&ie=UTF8&output=embed`;
}

export function buildMapsSearchUrl(locale) {
  const query = mapsQuery(locale);
  if (!query) return "";
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function postalAddressFor(locale) {
  const { site } = bundleFor(locale);
  const address = site.address || {};
  const english = locale === "en";
  return {
    "@type": "PostalAddress",
    streetAddress: english ? address.streetEn || address.street : address.street,
    postalCode: address.postalCode,
    addressLocality: english ? address.localityEn || address.locality : address.locality,
    addressRegion: english ? address.regionEn || address.region : address.region,
    addressCountry: address.country || "BG",
  };
}

export const i18nMixin = {
  computed: {
    locale() {
      return (this.$route.meta && this.$route.meta.locale) || defaultLocale;
    },
    bundle() {
      return bundleFor(this.locale);
    },
    site() {
      return this.bundle.site;
    },
    pages() {
      return this.bundle.pages;
    },
    standards() {
      return this.bundle.standards;
    },
    news() {
      return this.bundle.news;
    },
    ui() {
      return this.site.ui;
    },
    locales() {
      return localeList;
    },
    mapsEmbedSrc() {
      return buildMapsEmbedSrc(this.locale);
    },
    mapsSearchUrl() {
      return buildMapsSearchUrl(this.locale);
    },
  },
  methods: {
    localePath(pageKey, params) {
      return localizedPath(pageKey, this.locale, params);
    },
    switchLocalePath(targetLocale) {
      return alternatePath(this.$route, targetLocale);
    },
    telHref(phone) {
      if (!phone) return "";
      return "tel:" + String(phone).replace(/[^\d+]/g, "");
    },
  },
};
