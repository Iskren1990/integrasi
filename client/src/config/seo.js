import {
  bundleFor,
  defaultLocale,
  localeList,
  localeMeta,
  localizedPath,
  seoTitle,
  postalAddressFor,
  buildMapsSearchUrl,
} from "./content";

function escapeAttr(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}

function originFrom(siteUrl) {
  return String(siteUrl || "").replace(/\/$/, "");
}

export function breadcrumbsFor(path, locale) {
  const { site } = bundleFor(locale);
  const homePath = localizedPath("home", locale);
  const crumbs = [{ name: site.ui.homeCrumb, path: homePath }];
  const clean = path === "/" ? "/" : path.replace(/\/+$/, "") || "/";
  if (clean === homePath) return crumbs;

  for (const item of site.nav) {
    const itemPath = localizedPath(item.page, locale);
    if (itemPath === clean) {
      crumbs.push({ name: item.label, path: itemPath });
      return crumbs;
    }
    for (const child of item.children || []) {
      const childPath = localizedPath(child.page, locale);
      if (childPath === clean) {
        crumbs.push({ name: item.label, path: itemPath });
        crumbs.push({ name: child.label, path: childPath });
        return crumbs;
      }
    }
  }

  const extras = [
    ["privacy", site.footerLinks.find((l) => l.page === "privacy")?.label],
    ["news", site.footerLinks.find((l) => l.page === "news")?.label],
    ["contact", site.contact.h1],
    ["standards", site.nav.find((n) => n.page === "standards")?.label],
  ];
  for (const [key, label] of extras) {
    if (clean === localizedPath(key, locale) && label) {
      crumbs.push({ name: label, path: clean });
      return crumbs;
    }
  }

  return crumbs;
}

function hreflangLinks(pageKey, origin, params) {
  if (!pageKey || pageKey === "not-found") return [];
  return localeList.map((loc) => ({
    lang: loc.html,
    href: `${origin}${localizedPath(pageKey, loc.code, params)}`,
  }));
}

export function resolveSeo(route, siteUrl) {
  const locale = (route.meta && route.meta.locale) || defaultLocale;
  const pageKey = route.meta && route.meta.pageKey;
  const { site } = bundleFor(locale);
  const loc = localeMeta(locale);
  const origin = originFrom(siteUrl);
  const path = route.path === "/" ? "/" : route.path.replace(/\/+$/, "") || "/";
  const params = {};
  const notFound = route.meta && route.meta.pageKey === "not-found";
  const crumbs = notFound
    ? [
        { name: site.ui.homeCrumb, path: localizedPath("home", locale) },
        { name: site.ui.notFoundTitle, path },
      ]
    : breadcrumbsFor(path, locale);

  let title = route.meta.title || seoTitle(null, locale);
  let description = route.meta.description || site.defaultDescription;

  if (notFound) {
    title = seoTitle(site.ui.notFoundTitle, locale);
    description = site.ui.notFoundBody;
  }

  const canonical = `${origin}${path}`;
  const image = `${origin}${site.seo.ogImage}`;
  const alternates = notFound ? [] : hreflangLinks(pageKey, origin, params);
  if (alternates.length) {
    const defaultHref = `${origin}${localizedPath(pageKey, defaultLocale, params)}`;
    alternates.push({ lang: "x-default", href: defaultHref });
  }

  return {
    notFound,
    status: notFound ? 404 : 200,
    robots: notFound ? "noindex, nofollow" : "index, follow",
    title,
    description,
    canonical,
    image,
    preloadImage: pageKey === "home" ? site.assets.hero : "",
    locale: loc.og,
    lang: loc.html,
    crumbs,
    origin,
    alternates,
    jsonLd: buildJsonLd({
      origin,
      canonical,
      title,
      description,
      crumbs,
      notFound,
      locale,
      pageKey,
      site,
    }),
  };
}

function buildJsonLd({ origin, canonical, title, description, crumbs, notFound, locale, pageKey, site }) {
  const mapsUrl = buildMapsSearchUrl(locale);
  const organization = {
    "@type": "ProfessionalService",
    "@id": `${origin}/#organization`,
    name: site.companyName,
    legalName: site.legalName,
    url: origin,
    email: site.email,
    telephone: site.phones && site.phones[0],
    image: `${origin}${site.seo.ogImage}`,
    address: site.address ? postalAddressFor(locale) : undefined,
    hasMap: mapsUrl || undefined,
    areaServed: "BG",
    sameAs: site.facebookUrl && site.facebookUrl !== "#" ? [site.facebookUrl] : undefined,
  };

  const website = {
    "@type": "WebSite",
    "@id": `${origin}/#website`,
    url: origin,
    name: site.companyName,
    inLanguage: locale,
    publisher: { "@id": `${origin}/#organization` },
  };

  const webpage = {
    "@type": pageKey === "contact" ? "ContactPage" : "WebPage",
    "@id": `${canonical}#webpage`,
    url: canonical,
    name: title,
    description,
    inLanguage: locale,
    isPartOf: { "@id": `${origin}/#website` },
    about: { "@id": `${origin}/#organization` },
    mainEntity: pageKey === "contact" ? { "@id": `${origin}/#organization` } : undefined,
  };

  const graph = [organization, website, webpage];

  if (!notFound && crumbs.length) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: `${origin}${crumb.path}`,
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph.filter(Boolean),
  };
}

export function buildPreload(seo) {
  if (!seo.preloadImage) return "";
  return `<link rel="preload" as="image" href="${escapeAttr(seo.preloadImage)}" fetchpriority="high" data-lcp />`;
}

export function buildHead(seo) {
  const json = JSON.stringify(seo.jsonLd).replace(/</g, "\\u003c");
  const hreflang = (seo.alternates || [])
    .map(
      (item) =>
        `<link rel="alternate" hreflang="${escapeAttr(item.lang)}" href="${escapeAttr(item.href)}" />`
    )
    .join("\n    ");
  const ogAlternates = localeList
    .filter((loc) => loc.og !== seo.locale)
    .map((loc) => `<meta property="og:locale:alternate" content="${escapeAttr(loc.og)}" />`)
    .join("\n    ");
  return `
    <title>${escapeAttr(seo.title)}</title>
    <meta name="description" content="${escapeAttr(seo.description)}" />
    <meta name="robots" content="${escapeAttr(seo.robots)}" />
    <link rel="canonical" href="${escapeAttr(seo.canonical)}" />
    ${hreflang}
    <meta property="og:site_name" content="${escapeAttr(bundleFor(defaultLocale).site.companyName)}" />
    <meta property="og:locale" content="${escapeAttr(seo.locale)}" />
    ${ogAlternates}
    <meta property="og:title" content="${escapeAttr(seo.title)}" />
    <meta property="og:description" content="${escapeAttr(seo.description)}" />
    <meta property="og:url" content="${escapeAttr(seo.canonical)}" />
    <meta property="og:type" content="website" />
    <meta property="og:image" content="${escapeAttr(seo.image)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeAttr(seo.title)}" />
    <meta name="twitter:description" content="${escapeAttr(seo.description)}" />
    <meta name="twitter:image" content="${escapeAttr(seo.image)}" />
    <script type="application/ld+json" id="seo-jsonld">${json}</script>
  `;
}

export function applySeoToDocument(seo) {
  document.title = seo.title;
  document.documentElement.lang = seo.lang || "bg";

  const metas = [
    ["name", "description", seo.description],
    ["name", "robots", seo.robots],
    ["property", "og:title", seo.title],
    ["property", "og:description", seo.description],
    ["property", "og:url", seo.canonical],
    ["property", "og:image", seo.image],
    ["property", "og:type", "website"],
    ["property", "og:locale", seo.locale],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:title", seo.title],
    ["name", "twitter:description", seo.description],
    ["name", "twitter:image", seo.image],
  ];

  metas.forEach(([attr, key, value]) => {
    let el = document.head.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute("content", value);
  });

  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
  (seo.alternates || []).forEach((item) => {
    const link = document.createElement("link");
    link.setAttribute("rel", "alternate");
    link.setAttribute("hreflang", item.lang);
    link.setAttribute("href", item.href);
    document.head.appendChild(link);
  });

  document.head.querySelectorAll('meta[property="og:locale:alternate"]').forEach((el) => el.remove());
  localeList
    .filter((loc) => loc.og !== seo.locale)
    .forEach((loc) => {
      const el = document.createElement("meta");
      el.setAttribute("property", "og:locale:alternate");
      el.setAttribute("content", loc.og);
      document.head.appendChild(el);
    });

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", seo.canonical);

  let lcp = document.head.querySelector('link[rel="preload"][data-lcp]');
  if (seo.preloadImage) {
    if (!lcp) {
      lcp = document.createElement("link");
      lcp.rel = "preload";
      lcp.as = "image";
      lcp.setAttribute("fetchpriority", "high");
      lcp.setAttribute("data-lcp", "");
      document.head.insertBefore(lcp, document.head.firstChild);
    }
    lcp.href = seo.preloadImage;
  } else if (lcp) {
    lcp.remove();
  }

  let jsonLd = document.getElementById("seo-jsonld");
  if (!jsonLd) {
    jsonLd = document.createElement("script");
    jsonLd.type = "application/ld+json";
    jsonLd.id = "seo-jsonld";
    document.head.appendChild(jsonLd);
  }
  jsonLd.textContent = JSON.stringify(seo.jsonLd);
}
