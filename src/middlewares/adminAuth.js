function createAdminAuthMiddleware({ adminPassword }) {
  return function adminAuth(req, res, next) {
    const password = req.headers["x-admin-password"];

    if (!password || password !== adminPassword) {
      return res.status(401).json({
        ok: false,
        error: "Credenciales de admin invalidas."
      });
    }

    return next();
  };
}

module.exports = {
  createAdminAuthMiddleware
};
