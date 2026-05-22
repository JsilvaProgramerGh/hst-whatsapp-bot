const { getMissingVariables } = require("./env-common");

const missing = getMissingVariables().filter((key) => key.startsWith("SUPABASE_"));

if (missing.length) {
  console.error(`Faltan variables de Supabase: ${missing.join(", ")}`);
  process.exit(1);
}

async function main() {
  const { createClient } = require("@supabase/supabase-js");

  const client = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  });

  const { data, error } = await client.from("products").select("id").limit(1);

  if (error) {
    throw error;
  }

  console.log(`Conexion Supabase OK. Filas consultadas: ${Array.isArray(data) ? data.length : 0}`);
}

main().catch((error) => {
  console.error(`Fallo Supabase: ${error.message}`);
  process.exit(1);
});
