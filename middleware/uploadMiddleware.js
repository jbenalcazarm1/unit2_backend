// middleware/uploadMiddleware.js
const multer = require("multer");
const path = require("path");

// Configuración de almacenamiento
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // Carpeta donde se guardarán
  },
  filename: function (req, file, cb) {
    // Crear un nombre de archivo único (timestamp + nombre original)
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(
      null,
      file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname)
    );
  },
});

// Filtro de archivos (Validación de tipo)
const fileFilter = (req, file, cb) => {
  const allowedMimes = ["image/jpeg", "image/png", "image/gif"];
  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true); // Aceptar archivo
  } else {
    cb(
      new Error(
        "Tipo de archivo no válido. Solo se permiten imágenes (jpeg, png, gif)."
      ),
      false
    ); // Rechazar archivo
  }
};

// Configuración de Multer
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 1024 * 1024 * 5, // Límite de 5MB (Validación de tamaño)
  },
});

module.exports = upload;
