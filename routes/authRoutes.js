// routes/authRoutes.js
const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const {
  validateLogin,
  validateRegistration,
} = require("../middleware/validationMiddleware"); // Tarea 8
const { setAuthLayout } = require("../middleware/layoutMiddleware");

// Aplicar un layout específico para todas las rutas de autenticación
router.use(setAuthLayout);

// [GET] /auth/login - Mostrar formulario de login
router.get("/login", authController.renderLogin);

// [POST] /auth/login - Procesar login
router.post("/login", validateLogin, authController.handleLogin); // Tarea 8

// [GET] /auth/register - Mostrar formulario de registro (Opcional, pero útil)
router.get("/register", authController.renderRegister);

// [POST] /auth/register - Procesar registro
router.post("/register", validateRegistration, authController.handleRegister); // Tarea 8

// [GET] /auth/logout - Cerrar sesión
router.get("/logout", authController.handleLogout);

module.exports = router;
