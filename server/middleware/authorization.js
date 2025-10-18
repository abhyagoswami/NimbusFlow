var { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const httpError = require("../helpers/http-error");
const RESPONSE = require("../constants/status-codes");

module.exports = async function (req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    throw httpError(RESPONSE.UNAUTHORIZED, "Authorization header missing");
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    throw httpError(RESPONSE.UNAUTHORIZED, "Token missing");
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    user = await prisma.users.findUnique({
      where: { id: decoded.userId, email: decoded.email },
    });

    if (!user.token) {
      throw httpError(RESPONSE.UNAUTHORIZED, "Invalid token");
    }

    // Check if token matches the stored hashed token
    const tokenMatch =
      crypto.createHash("sha256").update(token).digest("hex") === user.token;
    if (!tokenMatch) {
      throw httpError(RESPONSE.UNAUTHORIZED, "Invalid token");
    }

    req.user = user; // Attach user info to request
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      throw httpError(RESPONSE.UNAUTHORIZED, "Token expired");
    } else {
      throw httpError(RESPONSE.UNAUTHORIZED, "Invalid token");
    }
  }
};
