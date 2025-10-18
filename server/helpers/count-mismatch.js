const httpError = require("./http-error");

module.exports = function countMismatch(guest_list, guest_count) {
  if (
    guest_count &&
    guest_list.length &&
    guest_list.length !== guest_count - 1
  ) {
    throw httpError(
      400,
      "Guest list length does not match number of guests specified.",
    );
  }
};
