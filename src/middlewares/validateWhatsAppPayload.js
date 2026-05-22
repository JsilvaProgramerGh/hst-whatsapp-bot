function validateWhatsAppPayloadShape(body) {
  const value = body?.entry?.[0]?.changes?.[0]?.value;
  const message = value?.messages?.[0];

  if (!Array.isArray(body?.entry) || body?.object !== "whatsapp_business_account") {
    return { valid: false, reason: "object o entry invalidos" };
  }

  if (!value) {
    return { valid: false, reason: "changes.value ausente" };
  }

  if (!message) {
    return { valid: true, actionable: false, reason: "payload sin mensaje utilizable" };
  }

  if (!message.id || !message.from || !message.type) {
    return { valid: false, reason: "mensaje sin id, from o type" };
  }

  const supportedTypes = ["text", "interactive"];

  if (!supportedTypes.includes(message.type)) {
    return { valid: true, actionable: false, reason: `tipo ${message.type} ignorado` };
  }

  return { valid: true, actionable: true };
}

module.exports = {
  validateWhatsAppPayloadShape
};
