// models/Product.js
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const ProductSchema = new Schema(
  {
    nombre: {
      type: String,
      required: [true, "El nombre es obligatorio"],
      trim: true,
    },
    precio: {
      type: Number,
      required: [true, "El precio es obligatorio"],
      min: [0, "El precio no puede ser negativo"],
    },
    descripcion: {
      type: String,
      trim: true,
    },
    imagen: {
      type: String, // Guardaremos la RUTA a la imagen
      required: false,
    },
  },
  { timestamps: true }
); // Añade createdAt y updatedAt

module.exports = mongoose.model("Product", ProductSchema);
