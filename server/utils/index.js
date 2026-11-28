function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || "").trim());
}

function globalErrorHandler(err, req, res, next) {
  const status = err.status || 500;
  if (process.env.NODE_ENV !== "production") {
    console.error(err);
  }
  res.status(status).json({
    ok: false,
    message: status === 500 ? "Възникна грешка." : err.message,
  });
}

module.exports = {
  isEmail,
  globalErrorHandler,
};
