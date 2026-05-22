const dotenv = require("dotenv");
const path = require("path");
const crypto = require("crypto");

dotenv.config({
  path: path.join(process.cwd(), ".env")
});

function buildPayload() {
  const now = Date.now();

  return {
    object: "whatsapp_business_account",
    entry: [
      {
        id: "entry-demo-1",
        changes: [
          {
            field: "messages",
            value: {
              messaging_product: "whatsapp",
              metadata: {
                display_phone_number: "593999999999",
                phone_number_id: process.env.WHATSAPP_PHONE_NUMBER_ID || "1234567890"
              },
              contacts: [
                {
                  profile: {
                    name: "Cliente Demo"
                  },
                  wa_id: "593999123456"
                }
              ],
              messages: [
                {
                  from: "593999123456",
                  id: `wamid.demo.${now}`,
                  timestamp: String(Math.floor(now / 1000)),
                  type: "text",
                  text: {
                    body: "Hola"
                  }
                }
              ]
            }
          }
        ]
      }
    ]
  };
}

async function main() {
  const baseUrl = process.env.APP_BASE_URL || `http://localhost:${process.env.PORT || 3000}`;
  const payload = buildPayload();
  const rawBody = JSON.stringify(payload);
  const headers = {
    "Content-Type": "application/json"
  };

  if (process.env.META_APP_SECRET) {
    const signature = crypto.createHmac("sha256", process.env.META_APP_SECRET).update(rawBody).digest("hex");
    headers["x-hub-signature-256"] = `sha256=${signature}`;
  }

  const response = await fetch(`${baseUrl}/webhook`, {
    method: "POST",
    headers,
    body: rawBody
  });

  const body = await response.text();
  console.log(`HTTP ${response.status}`);
  console.log(body);

  if (!response.ok) {
    process.exit(1);
  }
}

main().catch((error) => {
  console.error(`Simulacion webhook fallo: ${error.message}`);
  process.exit(1);
});
