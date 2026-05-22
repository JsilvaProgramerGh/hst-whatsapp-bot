const crypto = require("crypto");
const { env } = require("../config/env");
const { logger } = require("../utils/logger");

function rawBodySaver(req, _res, buffer) {
  if (buffer?.length) {
    req.rawBody = buffer.toString("utf8");
  }
}

function validateMetaSignature(req, _res, next) {
  if (!env.META_APP_SECRET || !req.rawBody) {
    return next();
  }

  const signature = req.headers["x-hub-signature-256"];

  if (!signature) {
    const error = new Error("Firma de Meta ausente.");
    error.statusCode = 401;
    return next(error);
  }

  const expectedSignature = `sha256=${crypto
    .createHmac("sha256", env.META_APP_SECRET)
    .update(req.rawBody)
    .digest("hex")}`;

  const signatureBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expectedSignature);

  if (signatureBuffer.length !== expectedBuffer.length || !crypto.timingSafeEqual(signatureBuffer, expectedBuffer)) {
    const error = new Error("Firma de Meta invalida.");
    error.statusCode = 401;
    return next(error);
  }

  return next();
}

function notFoundHandler(req, res) {
  res.status(404).json({
    ok: false,
    error: "Ruta no encontrada",
    requestId: req.requestId
  });
}

function errorHandler(error, req, res, _next) {
  const statusCode = error.statusCode || 500;

  logger.error("request_error", {
    requestId: req.requestId,
    statusCode,
    error
  });

  res.status(statusCode).json({
    ok: false,
    error: error.message || "Error interno del servidor",
    requestId: req.requestId
  });
}

module.exports = {
  rawBodySaver,
  validateMetaSignature,
  notFoundHandler,
  errorHandler
};
