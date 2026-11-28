function notFound(req, res, next) {
  if (req.path.startsWith("/api/")) {
    return res.status(404).json({ ok: false, message: "Not found" });
  }
  return next();
}

module.exports = {
  notFound,
};
