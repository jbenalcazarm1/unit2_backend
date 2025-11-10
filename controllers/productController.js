// controllers/productController.js
const Product = require("../models/Products");
const { validationResult } = require("express-validator");
const asyncHandler = require("express-async-handler");
const fs = require("fs");
const path = require("path");

// [GET] Listar todos
exports.getAllProducts = asyncHandler(async (req, res) => {
  const products = await Product.find().lean(); // .lean() para Handlebars
  res.render("products/list", { products, user: req.session.user });
});

// [GET] Mostrar formulario de creación
exports.renderNewProductForm = (req, res) => {
  res.render("products/form", {
    title: "Nuevo Producto",
    user: req.session.user,
  });
};

// [POST] Crear producto
exports.createProduct = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).render("products/form", {
      title: "Nuevo Producto",
      errors: errors.array(),
      product: req.body,
      user: req.session.user,
    });
  }

  const { nombre, precio, descripcion } = req.body;
  const newProduct = new Product({ nombre, precio, descripcion });

  // Tarea 6: Manejo de imagen
  if (req.file) {
    // Guardamos la ruta relativa
    newProduct.imagen = `/uploads/${req.file.filename}`;
  }

  await newProduct.save();
  res.redirect("/products");
});

// [GET] Mostrar formulario de edición
exports.renderEditProductForm = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).lean();
  if (!product) {
    return res.status(404).send("Producto no encontrado");
  }
  res.render("products/form", {
    title: "Editar Producto",
    product,
    user: req.session.user,
    editing: true,
  });
});

// [POST] Actualizar producto
exports.updateProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).render("products/form", {
      title: "Editar Producto",
      errors: errors.array(),
      product: { ...req.body, _id: id },
      user: req.session.user,
      editing: true,
    });
  }

  const product = await Product.findById(id);
  if (!product) {
    return res.status(404).send("Producto no encontrado");
  }

  // Tarea 6: Actualizar imagen (y borrar la anterior si existe)
  let imagePath = product.imagen;
  if (req.file) {
    // Si hay una imagen nueva, borrar la anterior
    if (product.imagen) {
      const oldPath = path.join(__dirname, "..", product.imagen);
      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath); // Borrar archivo antiguo
      }
    }
    imagePath = `/uploads/${req.file.filename}`;
  }

  // Actualizar datos
  product.nombre = req.body.nombre;
  product.precio = req.body.precio;
  product.descripcion = req.body.descripcion;
  product.imagen = imagePath;

  await product.save();
  res.redirect("/products");
});

// [POST] Eliminar producto
exports.deleteProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const product = await Product.findByIdAndDelete(id);

  if (!product) {
    return res.status(404).send("Producto no encontrado");
  }

  // Borrar la imagen asociada
  if (product.imagen) {
    const oldPath = path.join(__dirname, "..", product.imagen);
    if (fs.existsSync(oldPath)) {
      fs.unlinkSync(oldPath);
    }
  }

  res.redirect("/products");
});
