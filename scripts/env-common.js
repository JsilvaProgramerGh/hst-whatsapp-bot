const path = require("path");
const dotenv = require("dotenv");
const { ENV_SPECS } = require("../src/config/env-specs");

dotenv.config({
  path: path.join(process.cwd(), ".env")
});

function getMissingVariables() {
  return ENV_SPECS.filter((spec) => spec.required && !String(process.env[spec.key] || "").trim()).map((spec) => spec.key);
}

module.exports = {
  getMissingVariables
};
