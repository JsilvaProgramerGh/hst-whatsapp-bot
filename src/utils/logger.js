function serializeError(error) {
  if (!error) return undefined;

  return {
    message: error.message,
    stack: error.stack,
    name: error.name
  };
}

function log(level, message, meta) {
  const payload = {
    level,
    time: new Date().toISOString(),
    message
  };

  if (meta) {
    payload.meta = meta;
  }

  process.stdout.write(`${JSON.stringify(payload)}\n`);
}

const logger = {
  info: (message, meta) => log("info", message, meta),
  warn: (message, meta) => log("warn", message, meta),
  error: (message, meta) => {
    if (meta?.error instanceof Error) {
      meta.error = serializeError(meta.error);
    }
    log("error", message, meta);
  }
};

module.exports = {
  logger,
  serializeError
};
