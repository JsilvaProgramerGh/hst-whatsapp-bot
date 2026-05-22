const express = require("express");
const { env } = require("../config/env");
const { validateMetaSignature } = require("../middlewares/errorHandlers");
const { validateWhatsAppPayloadShape } = require("../middlewares/validateWhatsAppPayload");
const { logger } = require("../utils/logger");

function createWebhookRouter({ botService }) {
  const router = express.Router();

  router.get("/", (req, res) => {
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    logger.info("webhook_verification_attempt", {
      mode,
      tokenPresent: Boolean(token),
      challengePresent: Boolean(challenge)
    });

    if (mode === "subscribe" && token === env.VERIFY_TOKEN) {
      logger.info("webhook_verification_success");
      return res.status(200).send(challenge);
    }

    logger.warn("webhook_verification_failed", {
      mode,
      tokenMatched: token === env.VERIFY_TOKEN
    });

    return res.status(403).json({
      ok: false,
      error: "Token de verificacion invalido"
    });
  });

  router.post("/", validateMetaSignature, async (req, res, next) => {
    try {
      const validation = validateWhatsAppPayloadShape(req.body);

      if (!validation.valid) {
        return res.status(400).json({
          ok: false,
          error: `Payload invalido: ${validation.reason}`
        });
      }

      if (!validation.actionable) {
        logger.info("webhook_payload_ignored", {
          reason: validation.reason
        });

        return res.status(200).json({
          ok: true,
          ignored: true,
          reason: validation.reason
        });
      }

      logger.info("webhook_payload_received", {
        messageId: req.body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0]?.id,
        from: req.body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0]?.from,
        type: req.body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0]?.type
      });

      await botService.processWebhook(req.body);

      return res.status(200).json({
        ok: true
      });
    } catch (error) {
      return next(error);
    }
  });

  return router;
}

module.exports = {
  createWebhookRouter
};
