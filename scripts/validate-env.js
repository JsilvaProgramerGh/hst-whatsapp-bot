const { getMissingVariables } = require("./env-common");

const missing = getMissingVariables();

if (missing.length) {
  console.error(`Faltan variables obligatorias: ${missing.join(", ")}`);
  process.exit(1);
}

console.log("Variables obligatorias presentes.");
