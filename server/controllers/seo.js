const fs = require("fs");
const path = require("path");

function loadJson(contentRoot, rel) {
  return JSON.parse(fs.readFileSync(path.join(contentRoot, rel), "utf8"));
}

function loadI18n(contentRoot) {
  const localeConfig = loadJson(contentRoot, "locales.json");
  const routes = loadJson(contentRoot, "routes.json");
  const shared = loadJson(contentRoot, "shared.json");
  const sites = {};
  localeConfig.locales.forEach((loc) => {
    sites[loc.code] = loadJson(contentRoot, path.join(loc.code, "site.json"));
  });
  return { localeConfig, routes, shared, sites };
}

function localizedPath(routes, pageKey, locale, params = {}) {
  const table = routes[pageKey];
  if (!table) return locale === "bg" ? "/" : `/${locale}`;
  let locPath = table[locale] || table.bg;
  Object.entries(params).forEach(([key, value]) => {
    locPath = locPath.replace(`:${key}`, value);
  });
  return locPath;
}

function allLocalizedUrls(data) {
  const { localeConfig, routes, sites } = data;
  const defaultLocale = localeConfig.defaultLocale;
  const urls = [];
  const pageKeys = Object.keys(routes).filter((key) => key !== "contractor-category");

  pageKeys.forEach((pageKey) => {
    localeConfig.locales.forEach((loc) => {
      urls.push({
        pageKey,
        locale: loc.code,
        path: localizedPath(routes, pageKey, loc.code),
        params: {},
      });
    });
  });

  const cats = sites[defaultLocale].contractorCategories || [];
  cats.forEach((cat) => {
    localeConfig.locales.forEach((loc) => {
      urls.push({
        pageKey: "contractor-category",
        locale: loc.code,
        path: localizedPath(routes, "contractor-category", loc.code, { slug: cat.slug }),
        params: { slug: cat.slug },
      });
    });
  });

  return urls;
}

function priorityFor(pageKey, locale, defaultLocale) {
  if (pageKey === "home") return locale === defaultLocale ? "1.0" : "0.9";
  if (pageKey === "contact" || pageKey === "about") return "0.9";
  if (pageKey === "contractor-category") return "0.5";
  if (pageKey === "privacy") return "0.3";
  return "0.7";
}

function changefreqFor(pageKey) {
  if (pageKey === "home" || pageKey === "news") return "weekly";
  return "monthly";
}

function hreflangLinks(origin, routes, localeConfig, pageKey, params) {
  const links = localeConfig.locales.map((loc) => {
    const href = `${origin}${localizedPath(routes, pageKey, loc.code, params)}`;
    return `    <xhtml:link rel="alternate" hreflang="${loc.html}" href="${href}" />`;
  });
  const defaultHref = `${origin}${localizedPath(
    routes,
    pageKey,
    localeConfig.defaultLocale,
    params
  )}`;
  links.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${defaultHref}" />`);
  return links.join("\n");
}

function sitemapXml(config, data) {
  const origin = config.SITE_URL.replace(/\/$/, "");
  const lastmod = data.shared.updatedAt || new Date().toISOString().slice(0, 10);
  const defaultLocale = data.localeConfig.defaultLocale;
  const urls = allLocalizedUrls(data)
    .map((entry) => {
      const alternates = hreflangLinks(
        origin,
        data.routes,
        data.localeConfig,
        entry.pageKey,
        entry.params
      );
      return `  <url>
    <loc>${origin}${entry.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreqFor(entry.pageKey)}</changefreq>
    <priority>${priorityFor(entry.pageKey, entry.locale, defaultLocale)}</priority>
${alternates}
  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}

function robotsTxt(config) {
  const origin = config.SITE_URL.replace(/\/$/, "");
  return `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${origin}/sitemap.xml
`;
}

function getSitemap(config) {
  return function sitemap(req, res) {
    const data = loadI18n(config.CONTENT_ROOT);
    res.type("application/xml").send(sitemapXml(config, data));
  };
}

function getRobots(config) {
  return function robots(req, res) {
    res.type("text/plain").send(robotsTxt(config));
  };
}

module.exports = {
  loadI18n,
  allLocalizedUrls,
  getSitemap,
  getRobots,
};
