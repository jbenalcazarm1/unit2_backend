// middleware/authMiddleware.js

// Verifica si el usuario está autenticado
const isAuthenticated = (req, res, next) => {
  if (req.session.user) {
    // Si hay un usuario en la sesión, continuar
    return next();
  }
  // Si no, redirigir al login
  res.redirect("/auth/login");
};

module.exports = { isAuthenticated };
