const { env } = require("../config/env");
const { logger } = require("../utils/logger");

function createWhatsAppService() {
  const apiUrl = `https://graph.facebook.com/${env.WHATSAPP_API_VERSION}/${env.WHATSAPP_PHONE_NUMBER_ID}/messages`;

  async function send(payload) {
    logger.info("whatsapp_send", {
      to: payload.to,
      type: payload.type
    });

    if (env.MOCK_EXTERNAL_SERVICES) {
      return {
        ok: true,
        mocked: true,
        payload
      };
    }

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.WHATSAPP_ACCESS_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        ...payload
      })
    });

    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(`Error enviando a WhatsApp: ${response.status} ${errorBody}`);
    }

    const body = await response.json();
    logger.info("whatsapp_send_success", {
      to: payload.to,
      type: payload.type
    });
    return body;
  }

  return {
    sendText(to, body) {
      return send({
        to,
        type: "text",
        text: {
          preview_url: false,
          body
        }
      });
    },

    sendButtons(to, body, buttons) {
      return send({
        to,
        type: "interactive",
        interactive: {
          type: "button",
          body: { text: body },
          action: {
            buttons: buttons.map((button) => ({
              type: "reply",
              reply: {
                id: button.id,
                title: button.title
              }
            }))
          }
        }
      });
    },

    sendList(to, body, buttonText, sections) {
      return send({
        to,
        type: "interactive",
        interactive: {
          type: "list",
          body: { text: body },
          action: {
            button: buttonText,
            sections
          }
        }
      });
    }
  };
}

module.exports = {
  createWhatsAppService
};
