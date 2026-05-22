const { createApp } = require("./app");
const { env } = require("./config/env");
const { logger } = require("./utils/logger");

const app = createApp();

app.listen(env.PORT, () => {
  logger.info(`Servidor activo en puerto ${env.PORT}`);
});
