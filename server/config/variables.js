const path = require("path");

require("dotenv").config({
  path: path.join(__dirname, ".env"),
});

const publicUrl =
  process.env.SITE_URL ||
  process.env.RENDER_EXTERNAL_URL ||
  "http://localhost:3001";

module.exports = {
  PORT: Number(process.env.PORT) || 3001,
  NODE_ENV: process.env.NODE_ENV || "development",
  isProd: process.env.NODE_ENV === "production",
  SITE_URL: publicUrl,
  CLIENT_ORIGIN: process.env.CLIENT_ORIGIN || publicUrl,
  ROOT: path.join(__dirname, "..", ".."),
  CLIENT_ROOT: path.join(__dirname, "..", "..", "client"),
  CONTENT_ROOT: path.join(__dirname, "..", "..", "content"),
};
