const ENV_SPECS = [
  { key: "NODE_ENV", defaultValue: "development" },
  { key: "PORT", defaultValue: "3000" },
  { key: "APP_BASE_URL", defaultValue: "" },
  { key: "VERIFY_TOKEN", required: true },
  { key: "WHATSAPP_ACCESS_TOKEN", required: true },
  { key: "WHATSAPP_PHONE_NUMBER_ID", required: true },
  { key: "WHATSAPP_API_VERSION", defaultValue: "v22.0" },
  { key: "WHATSAPP_BUSINESS_ACCOUNT_ID", defaultValue: "" },
  { key: "META_APP_SECRET", defaultValue: "" },
  { key: "SUPABASE_URL", required: true },
  { key: "SUPABASE_SERVICE_ROLE_KEY", required: true },
  { key: "SUPABASE_DB_SCHEMA", defaultValue: "public" },
  { key: "ADMIN_PASSWORD", required: true },
  { key: "BOT_OWNER_PHONE", defaultValue: "" },
  { key: "DEFAULT_COUNTRY_CODE", defaultValue: "593" },
  { key: "HUMAN_HANDOFF_MINUTES", defaultValue: "30" },
  { key: "OPENAI_API_KEY", defaultValue: "" },
  { key: "MOCK_EXTERNAL_SERVICES", defaultValue: "false" }
];

module.exports = {
  ENV_SPECS
};
