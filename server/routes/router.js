const { postContact } = require("../controllers/contact");
const { getSitemap, getRobots } = require("../controllers/seo");
const { notFound } = require("../middleware");

module.exports = function setupRouter(app, config) {
  app.get("/sitemap.xml", getSitemap(config));
  app.get("/robots.txt", getRobots(config));
  app.post("/api/contact", postContact);
  app.use("/api", notFound);
};
