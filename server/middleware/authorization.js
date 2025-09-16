// Placeholder auth, to be refined
const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  const bearer = req.headers["authorization"];

  if (!bearer) {
    return res.status(401).json({
      error: true,
      message: "Authorization header ('Bearer token') not found",
    });
  }

  const token = bearer.split(" ");

  if (token.length !== 2 || token[0] !== "Bearer") {
    return res.status(401).json({
      error: true,
      message: "Authorization header ('Bearer token') not found",
    });
  }

  const tokenValue = token[1];

  try {
    jwt.verify(tokenValue, process.env.JWT_SECRET);
  } catch (e) {
    if (e.name === "TokenExpiredError") {
      return res
        .status(401)
        .json({ error: true, message: "JWT token has expired" });
    } else {
      return res
        .status(401)
        .json({ error: true, message: "Invalid JWT token" });
    }
  }

  next();
};
