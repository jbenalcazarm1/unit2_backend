// middleware/layoutMiddleware.js

// Middleware para establecer un layout específico para un grupo de rutas
const setAuthLayout = (req, res, next) => {
  res.locals.layout = "authLayout";
  next();
};

module.exports = { setAuthLayout };