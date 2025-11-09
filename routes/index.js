// routes/index.js
const express = require("express");
const router = express.Router();

const authRoutes = require("./authRoutes");
const productRoutes = require("./productRoutes");

// Prefijos de rutas
router.use("/auth", authRoutes);
router.use("/products", productRoutes);

// Ruta de chat (ejemplo)
router.get("/chat", (req, res) => {
  if (!req.session.user) {
    return res.redirect("/auth/login");
  }
  res.render("chat", { user: req.session.user });
});

// Ruta principal
router.get("/", (req, res) => {
  res.redirect("/products");
});

module.exports = router;
