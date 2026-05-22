const dotenv = require("dotenv");

dotenv.config();

async function main() {
  const baseUrl = process.env.APP_BASE_URL || `http://localhost:${process.env.PORT || 3000}`;
  const response = await fetch(`${baseUrl}/health`);

  if (!response.ok) {
    throw new Error(`Health respondio ${response.status}`);
  }

  const body = await response.json();
  console.log(JSON.stringify(body, null, 2));
}

main().catch((error) => {
  console.error(`Health check fallo: ${error.message}`);
  process.exit(1);
});
