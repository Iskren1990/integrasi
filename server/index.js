const fs = require("fs");
const path = require("path");
const http = require("http");
const { pathToFileURL } = require("url");
const express = require("express");

const config = require("./config/variables");
const { globalErrorHandler } = require("./utils");

async function createServer() {
  const app = express();
  const server = http.createServer(app);

  require("./config/express")(app, config);
  require("./config/app")(app);
  require("./routes/router")(app, config);

  const indexHtmlPath = path.join(config.CLIENT_ROOT, "index.html");
  let vite;

  if (!config.isProd) {
    const { createServer: createViteServer } = await import("vite");
    vite = await createViteServer({
      configFile: path.join(config.CLIENT_ROOT, "vite.config.js"),
      root: config.CLIENT_ROOT,
      server: { middlewareMode: true },
      appType: "custom",
    });
    app.use(vite.middlewares);
  } else {
    const distClient = path.join(config.CLIENT_ROOT, "dist", "client");
    app.use(express.static(distClient, { index: false }));
  }

  app.use(async (req, res, next) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      return next();
    }
    try {
      const url = req.originalUrl;
      let template;
      let render;

      if (!config.isProd) {
        template = fs.readFileSync(indexHtmlPath, "utf8");
        template = await vite.transformIndexHtml(url, template);
        ({ render } = await vite.ssrLoadModule("/src/entry-server.js"));
      } else {
        template = fs.readFileSync(
          path.join(config.CLIENT_ROOT, "dist", "client", "index.html"),
          "utf8"
        );
        ({ render } = await import(
          pathToFileURL(
            path.join(config.CLIENT_ROOT, "dist", "server", "entry-server.js")
          ).href
        ));
      }

      const { html, head, status, lang } = await render(url, config.SITE_URL);
      const page = template
        .replace(/<html lang="[^"]*">/, `<html lang="${lang || "bg"}">`)
        .replace("<!--app-head-->", head)
        .replace("<!--app-html-->", html);

      res
        .status(status || 200)
        .set({ "Content-Type": "text/html; charset=utf-8" })
        .end(page);
    } catch (err) {
      if (vite) {
        vite.ssrFixStacktrace(err);
      }
      next(err);
    }
  });

  app.use(globalErrorHandler);

  server.listen(config.PORT, () => {
    console.info("Server is running.");
    console.info(`Open app on: \x1b[35mhttp://localhost:${config.PORT}\x1b[0m`);
  });
}

createServer().catch((err) => {
  console.error(err);
  process.exit(1);
});
