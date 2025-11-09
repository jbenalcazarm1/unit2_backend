// controllers/authController.js
const User = require("../models/User");
const { validationResult } = require("express-validator");
const asyncHandler = require("express-async-handler"); // Para manejo de errores async

// Mostrar vista de Login
exports.renderLogin = (req, res) => {
  res.render("auth/login", { layout: "authLayout" }); // Asumiendo un layout simple
};

// Mostrar vista de Registro
exports.renderRegister = (req, res) => {
  res.render("auth/register", { layout: "authLayout" });
};

// Manejar Registro
exports.handleRegister = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    // Manejar errores de validación
    return res.status(400).render("auth/register", {
      layout: "authLayout",
      errors: errors.array(),
      data: req.body,
    });
  }

  const { username, password } = req.body;
  const existingUser = await User.findOne({ username });

  if (existingUser) {
    return res.status(400).render("auth/register", {
      layout: "authLayout",
      errors: [{ msg: "El nombre de usuario ya existe" }],
      data: req.body,
    });
  }

  // El pre-hook en el modelo User se encargará de hashear la contraseña
  const user = new User({ username, password });
  await user.save();

  res.redirect("/auth/login");
});

// Manejar Login
exports.handleLogin = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).render("auth/login", {
      layout: "authLayout",
      errors: errors.array(),
      data: req.body,
    });
  }

  const { username, password } = req.body;
  const user = await User.findOne({ username });

  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).render("auth/login", {
      layout: "authLayout",
      errors: [{ msg: "Credenciales inválidas" }],
      data: req.body,
    });
  }

  // Guardar usuario en la sesión
  req.session.user = {
    id: user._id,
    username: user.username,
  };

  res.redirect("/products");
});

// Manejar Logout
exports.handleLogout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return next(err);
    }
    res.redirect("/auth/login");
  });
};
