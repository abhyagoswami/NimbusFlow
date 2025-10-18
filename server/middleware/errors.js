module.exports = function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  // log and send error
  console.error("Error handler:", err.message);

  if (err.name === "PrismaClientKnownRequestError") {
    res
      .status(err.status || 500)
      .json({ message: err.message || "Database failure" });
  }

  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
  });
};
