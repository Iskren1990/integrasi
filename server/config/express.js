const fs = require("fs");
const express = require("express");
const cors = require("cors");
const path = require("path");

module.exports = function setupExpress(app, config) {
  app.disable("x-powered-by");
  app.use(
    cors({
      origin: config.CLIENT_ORIGIN,
    })
  );
  app.use(express.json({ limit: "32kb" }));
  app.use(express.urlencoded({ extended: true }));

  const brandDir = path.join(config.CLIENT_ROOT, "public", "local-brand");
  app.use("/local-brand", (req, res, next) => {
    const filePath = path.join(brandDir, path.normalize(req.path).replace(/^[/\\]+/, ""));
    if (!filePath.startsWith(brandDir) || !fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
      return res.status(404).end();
    }
    return next();
  }, express.static(brandDir));
};
