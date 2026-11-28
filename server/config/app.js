module.exports = function setupApp(app) {
  app.set("trust proxy", 1);

  app.use((req, res, next) => {
    if (req.path.startsWith("/api/")) {
      res.setHeader("X-Robots-Tag", "noindex, nofollow");
    }
    next();
  });

  app.use((req, res, next) => {
    if (req.path.length > 1 && req.path.endsWith("/")) {
      const query = req.url.slice(req.path.length);
      return res.redirect(301, req.path.replace(/\/+$/, "") + query);
    }
    return next();
  });
};
