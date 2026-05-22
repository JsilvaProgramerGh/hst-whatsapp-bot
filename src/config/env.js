const dotenv = require("dotenv");
const { ENV_SPECS } = require("./env-specs");

dotenv.config();

function buildEnv() {
  const missing = [];
  const values = {};

  for (const spec of ENV_SPECS) {
    const value = process.env[spec.key] ?? spec.defaultValue ?? "";

    if (spec.required && !String(value).trim()) {
      missing.push(spec.key);
    }

    values[spec.key] = value;
  }

  if (missing.length) {
    throw new Error(`Faltan variables de entorno obligatorias: ${missing.join(", ")}`);
  }

  const port = Number(values.PORT);

  if (!Number.isInteger(port) || port <= 0) {
    throw new Error("La variable PORT debe ser un numero entero positivo.");
  }

  return {
    NODE_ENV: values.NODE_ENV,
    PORT: port,
    APP_BASE_URL: values.APP_BASE_URL || `http://localhost:${port}`,
    VERIFY_TOKEN: values.VERIFY_TOKEN,
    WHATSAPP_ACCESS_TOKEN: values.WHATSAPP_ACCESS_TOKEN,
    WHATSAPP_PHONE_NUMBER_ID: values.WHATSAPP_PHONE_NUMBER_ID,
    WHATSAPP_API_VERSION: values.WHATSAPP_API_VERSION,
    WHATSAPP_BUSINESS_ACCOUNT_ID: values.WHATSAPP_BUSINESS_ACCOUNT_ID,
    META_APP_SECRET: values.META_APP_SECRET,
    SUPABASE_URL: values.SUPABASE_URL,
    SUPABASE_SERVICE_ROLE_KEY: values.SUPABASE_SERVICE_ROLE_KEY,
    SUPABASE_DB_SCHEMA: values.SUPABASE_DB_SCHEMA,
    ADMIN_PASSWORD: values.ADMIN_PASSWORD,
    BOT_OWNER_PHONE: values.BOT_OWNER_PHONE,
    DEFAULT_COUNTRY_CODE: values.DEFAULT_COUNTRY_CODE,
    HUMAN_HANDOFF_MINUTES: Number(values.HUMAN_HANDOFF_MINUTES || 30),
    OPENAI_API_KEY: values.OPENAI_API_KEY,
    MOCK_EXTERNAL_SERVICES: String(values.MOCK_EXTERNAL_SERVICES).toLowerCase() === "true"
  };
}

const env = buildEnv();

module.exports = {
  ENV_SPECS,
  env
};
