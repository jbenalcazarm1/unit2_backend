// routes/productRoutes.js
const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const { isAuthenticated } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware"); // Tarea 6
const { validateProduct } = require("../middleware/validationMiddleware"); // Tarea 8

// Proteger todas las rutas de productos (solo usuarios logueados)
router.use(isAuthenticated);

// [GET] /products - Listar todos los productos
router.get("/", productController.getAllProducts);

// [GET] /products/new - Mostrar formulario para crear
router.get("/new", productController.renderNewProductForm);

// [POST] /products - Crear nuevo producto
router.post(
  "/",
  upload.single("imagen"), // Tarea 6: Middleware de Multer
  validateProduct, // Tarea 8: Middleware de Validación
  productController.createProduct
);

// [GET] /products/:id/edit - Mostrar formulario de edición
router.get("/:id/edit", productController.renderEditProductForm);

// [POST] /products/:id/update - Actualizar un producto
router.post(
  "/:id/update",
  upload.single("imagen"),
  validateProduct,
  productController.updateProduct
);

// [POST] /products/:id/delete - Eliminar un producto
router.post("/:id/delete", productController.deleteProduct);

module.exports = router;
