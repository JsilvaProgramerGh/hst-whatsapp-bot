const express = require("express");
const path = require("path");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const { env } = require("./config/env");
const { requestLogger } = require("./middlewares/requestLogger");
const { rawBodySaver, errorHandler, notFoundHandler } = require("./middlewares/errorHandlers");
const { createWebhookRouter } = require("./routes/webhook.routes");
const { createAdminRouter } = require("./routes/admin.routes");
const { createHealthRouter } = require("./routes/health.routes");
const { createBotService } = require("./services/bot.service");
const { createWhatsAppService } = require("./services/whatsapp.service");
const { createLeadRepository } = require("./repositories/lead.repository");
const { createMemoryLeadRepository } = require("./repositories/memory.repository");
const { supabase } = require("./services/supabase");

function createApp() {
  const app = express();
  const leadRepository = env.MOCK_EXTERNAL_SERVICES
    ? createMemoryLeadRepository()
    : createLeadRepository({ supabase });
  const whatsAppService = createWhatsAppService();
  const botService = createBotService({ leadRepository, whatsAppService });

  app.disable("x-powered-by");

  app.use(
    helmet({
      contentSecurityPolicy: false
    })
  );

  app.use(
    rateLimit({
      windowMs: 60 * 1000,
      max: 120,
      standardHeaders: true,
      legacyHeaders: false
    })
  );

  app.use(requestLogger);
  app.use("/webhook", express.json({ verify: rawBodySaver }));
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use("/admin", express.static(path.join(process.cwd(), "public", "admin")));

  app.use("/", createHealthRouter());
  app.use("/webhook", createWebhookRouter({ botService }));
  app.use("/api/admin", createAdminRouter({ leadRepository, adminPassword: env.ADMIN_PASSWORD }));

  app.get("/", (_req, res) => {
    res.json({
      ok: true,
      app: "HST Global Store WhatsApp Bot",
      admin: `${env.APP_BASE_URL}/admin`,
      health: `${env.APP_BASE_URL}/health`
    });
  });

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

module.exports = {
  createApp
};
