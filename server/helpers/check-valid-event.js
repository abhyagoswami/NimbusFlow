var { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const httpError = require("./http-error");
const RESPONSE = require("../constants/status-codes");

module.exports = async function checkEvent(id, guestName = null) {
  const event = await prisma.events.findUnique({
    where: { id: id },
  });

  if (!event) {
    if (guestName) {
      throw httpError(
        RESPONSE.BAD_REQUEST,
        `Invalid event id for guest ${guestName}.`,
      );
    } else {
      throw httpError(RESPONSE.BAD_REQUEST, "Invalid event id.");
    }
  }
};
