const express = require("express");
const { createAdminAuthMiddleware } = require("../middlewares/adminAuth");

function createAdminRouter({ leadRepository, adminPassword }) {
  const router = express.Router();
  const requireAdmin = createAdminAuthMiddleware({ adminPassword });

  router.post("/auth/login", (req, res) => {
    if (req.body?.password !== adminPassword) {
      return res.status(401).json({
        ok: false,
        error: "Contrasena invalida."
      });
    }

    return res.json({
      ok: true
    });
  });

  router.use(requireAdmin);

  router.get("/dashboard", async (req, res, next) => {
    try {
      const status = req.query.status || "todos";
      const [metrics, leads] = await Promise.all([
        leadRepository.getLeadMetrics(),
        leadRepository.listLeads({ status })
      ]);

      res.json({
        ok: true,
        metrics,
        leads
      });
    } catch (error) {
      next(error);
    }
  });

  router.get("/leads/:phone/conversation", async (req, res, next) => {
    try {
      const conversation = await leadRepository.getConversationByPhone(req.params.phone);
      res.json({
        ok: true,
        conversation
      });
    } catch (error) {
      next(error);
    }
  });

  router.patch("/leads/:id/status", async (req, res, next) => {
    try {
      const lead = await leadRepository.updateLeadStatus(req.params.id, req.body.status || "atendido");
      res.json({
        ok: true,
        lead
      });
    } catch (error) {
      next(error);
    }
  });

  return router;
}

module.exports = {
  createAdminRouter
};
