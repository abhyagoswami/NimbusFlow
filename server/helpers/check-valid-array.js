const httpError = require("./http-error");
const RESPONSE = require("../constants/status-codes");

module.exports = function checkArray(array) {
  if (!Array.isArray(array) || array.length === 0) {
    throw new Error(`Data array must be provided.`);
  }
};
