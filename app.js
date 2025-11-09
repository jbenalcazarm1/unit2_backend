// app.js
require("dotenv").config();
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const { engine } = require("express-handlebars");
const path = require("path");
const allRoutes = require("./routes"); // Importador de rutas

// --- Configuración Inicial ---
const app = express();
const server = http.createServer(app); // Servidor HTTP para Socket.io
const io = new Server(server); // Instancia de Socket.io
const PORT = process.env.PORT || 3000;

// --- Conexión a MongoDB (Mongoose) ---
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Conectado a MongoDB"))
  .catch((err) => console.error("Error de conexión a MongoDB:", err));

// --- Configuración de Sesión (Tarea 7) ---
const sessionMiddleware = session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
  cookie: {
    maxAge: 1000 * 60 * 60 * 24, // 1 día
  },
});
app.use(sessionMiddleware);

// --- Middlewares de Express ---
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
// Servir imágenes de 'uploads'
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// --- Configuración de Handlebars ---
app.engine(
  "hbs",
  engine({
    extname: ".hbs",
    defaultLayout: "main",
    layoutsDir: path.join(__dirname, "views/layouts"),
    partialsDir: path.join(__dirname, "views/partials"),
  })
);
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));

// --- Rutas ---
app.use("/", allRoutes);

// --- Lógica de Socket.io ---
// Compartir la sesión de Express con Socket.io
io.use((socket, next) => {
  sessionMiddleware(socket.request, {}, next);
});

// Lógica del Chat
io.on("connection", (socket) => {
  // Solo permitir conectar a usuarios autenticados
  if (!socket.request.session.user) {
    socket.disconnect(true);
    return;
  }

  const username = socket.request.session.user.username;
  console.log(`Usuario conectado al chat: ${username}`);

  // Saludo al nuevo usuario
  socket.emit("chat:message", {
    user: "Sistema",
    text: `¡Bienvenido al chat, ${username}!`,
  });
  // Avisar a los demás
  socket.broadcast.emit("chat:message", {
    user: "Sistema",
    text: `${username} se ha unido al chat.`,
  });

  // Escuchar mensajes
  socket.on("chat:message", (data) => {
    // Re-transmitir el mensaje a todos los clientes conectados
    io.emit("chat:message", { user: username, text: data.text });
  });

  // Desconexión
  socket.on("disconnect", () => {
    console.log(`Usuario desconectado: ${username}`);
    io.emit("chat:message", {
      user: "Sistema",
      text: `${username} ha abandonado el chat.`,
    });
  });
});

// --- Iniciar Servidor ---
server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
