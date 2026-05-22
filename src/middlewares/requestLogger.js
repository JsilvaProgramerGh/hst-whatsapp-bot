const crypto = require("crypto");
const { logger } = require("../utils/logger");

function requestLogger(req, res, next) {
  const requestId = req.headers["x-request-id"] || crypto.randomUUID();
  const startedAt = Date.now();

  req.requestId = requestId;
  res.setHeader("x-request-id", requestId);

  logger.info("request_started", {
    requestId,
    method: req.method,
    url: req.originalUrl
  });

  res.on("finish", () => {
    logger.info("request_finished", {
      requestId,
      method: req.method,
      url: req.originalUrl,
      statusCode: res.statusCode,
      durationMs: Date.now() - startedAt
    });
  });

  next();
}

module.exports = {
  requestLogger
};
