const fs = require("fs");

function isStyleModule(mod) {
  const id = mod.id || "";
  const file = mod.file || "";
  const url = mod.url || "";
  return (
    /\.(css|scss|sass|less|styl)(?:$|\?)/.test(file) ||
    /\.(css|scss|sass|less|styl)(?:$|\?)/.test(id) ||
    /[?&]vue&type=style/.test(id) ||
    /[?&]vue&type=style/.test(url)
  );
}

function styleHref(mod) {
  const url = mod.url || "";
  if (!url) return null;
  if (url.startsWith("/")) return url;
  if (url.startsWith("\0")) return `/@id/__x00__${url.slice(1)}`;
  return `/@id/${url}`;
}

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}

function cssFromModule(mod) {
  if (mod.ssrModule && typeof mod.ssrModule.default === "string") {
    return mod.ssrModule.default;
  }
  if (mod.file && /\.css$/.test(mod.file) && fs.existsSync(mod.file)) {
    return fs.readFileSync(mod.file, "utf8");
  }
  return null;
}

function collectStyleModules(startMods) {
  const seen = new Set();
  const styles = [];

  function visit(mod) {
    if (!mod || !mod.id || seen.has(mod.id)) return;
    seen.add(mod.id);
    if (isStyleModule(mod)) {
      styles.push(mod);
    }
    if (mod.importedModules) {
      for (const dep of mod.importedModules) {
        visit(dep);
      }
    }
  }

  for (const mod of startMods) {
    visit(mod);
  }
  return styles;
}

async function collectDevCss(vite, moduleIds) {
  if (!vite) return "";

  const starts = [];
  const entryUrls = [
    "/src/entry-server.js",
    "/src/entry-client.js",
    "/src/main.js",
  ];
  for (const url of entryUrls) {
    const mod = await vite.moduleGraph.getModuleByUrl(url, true);
    if (mod) starts.push(mod);
  }
  for (const id of moduleIds || []) {
    const mod = vite.moduleGraph.getModuleById(id);
    if (mod) starts.push(mod);
  }

  const seen = new Set();
  const tags = [];
  for (const mod of collectStyleModules(starts)) {
    const key = mod.id || mod.url;
    if (!key || seen.has(key)) continue;
    seen.add(key);

    const css = cssFromModule(mod);
    if (css != null) {
      tags.push(
        `<style type="text/css" data-vite-dev-id="${escapeAttr(mod.id)}">${css.replace(/<\/style/gi, "<\\/style")}</style>`
      );
      continue;
    }

    const href = styleHref(mod);
    if (href) {
      tags.push(
        `<link rel="stylesheet" href="${escapeAttr(href)}" data-ssr-css>`
      );
    }
  }

  return tags.join("\n    ");
}

module.exports = { collectDevCss };
