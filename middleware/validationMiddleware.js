// middleware/validationMiddleware.js
const { body } = require("express-validator");

// Reglas para el registro
const validateRegistration = [
  body("username", "El nombre de usuario es obligatorio").notEmpty().trim(),
  body("password", "La contraseña debe tener al menos 6 caracteres").isLength({
    min: 6,
  }),
];

// Reglas para el login
const validateLogin = [
  body("username", "El nombre de usuario es obligatorio").notEmpty().trim(),
  body("password", "La contraseña es obligatoria").notEmpty(),
];

// Reglas para el producto
const validateProduct = [
  body("nombre", "El nombre del producto es obligatorio").notEmpty().trim(),
  body("precio", "El precio debe ser un número positivo").isFloat({ gt: 0 }),
  body("descripcion", "La descripción es opcional").optional().trim(),
];

module.exports = {
  validateRegistration,
  validateLogin,
  validateProduct,
};
