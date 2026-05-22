const express = require("express");
const { env } = require("../config/env");

function createHealthRouter() {
  const router = express.Router();
  const bootedAt = new Date().toISOString();

  router.get("/health", (_req, res) => {
    res.json({
      ok: true,
      status: "healthy",
      service: "hst-global-store-whatsapp-bot",
      environment: env.NODE_ENV,
      uptimeSeconds: Math.round(process.uptime()),
      bootedAt,
      timestamp: new Date().toISOString()
    });
  });

  return router;
}

module.exports = {
  createHealthRouter
};
