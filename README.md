# Mi Tienda Online con Chat en Tiempo Real

Este es un proyecto de aplicación web full-stack construida con Node.js, Express, MongoDB y Handlebars. La aplicación simula una pequeña tienda online con gestión de productos y un chat en tiempo real para usuarios autenticados.

## ✨ Características Principales

- **Autenticación de Usuarios**: Sistema completo de registro, inicio de sesión y cierre de sesión.
- **Gestión de Sesiones**: Uso de `express-session` con persistencia en MongoDB (`connect-mongo`) para mantener a los usuarios conectados.
- **CRUD de Productos**:
    - **Crear**: Añadir nuevos productos al catálogo.
    - **Leer**: Ver la lista completa de productos.
    - **Actualizar**: Editar la información de un producto existente.
    - **Eliminar**: Borrar productos de la base de datos.
- **Subida de Imágenes**: Funcionalidad para subir imágenes de productos utilizando `multer`. Las imágenes antiguas se eliminan al actualizar por una nueva.
- **Chat en Tiempo Real**: Un chat global implementado con `Socket.IO` donde los usuarios conectados pueden comunicarse. El sistema notifica cuando un usuario se une o abandona el chat.
- **Vistas Dinámicas**: Renderizado del lado del servidor utilizando `express-handlebars`, con layouts separados para la aplicación principal y las vistas de autenticación.
- **Rutas Protegidas**: Middleware para asegurar que solo los usuarios autenticados puedan acceder a ciertas secciones como la gestión de productos y el chat.
- **Validación de Datos**: Uso de `express-validator` para validar los datos de entrada en formularios de registro, login y creación/edición de productos.

## 🛠️ Tecnologías Utilizadas

- **Backend**:
    - **Node.js**: Entorno de ejecución de JavaScript.
    - **Express.js**: Framework para la construcción de la API y el enrutamiento.
    - **MongoDB**: Base de datos NoSQL para almacenar usuarios y productos.
    - **Mongoose**: ODM para modelar los datos de la aplicación para MongoDB.
    - **Socket.IO**: Para la comunicación bidireccional y en tiempo real del chat.

- **Frontend**:
    - **Handlebars**: Motor de plantillas para renderizar las vistas en el servidor.
    - **JavaScript (Vanilla)**: Para la lógica del chat en el lado del cliente.
    - **CSS**: Estilos básicos personalizados para la interfaz de usuario.

- **Middleware y Herramientas**:
    - **`express-session` y `connect-mongo`**: Para la gestión de sesiones.
    - **`bcrypt`**: Para el hasheo seguro de contraseñas (integrado en el modelo `User`).
    - **`multer`**: Para manejar la subida de archivos (imágenes de productos).
    - **`express-validator`**: Para la validación de datos del servidor.
    - **`dotenv`**: Para la gestión de variables de entorno.
    - **`nodemon`**: Para reiniciar automáticamente el servidor durante el desarrollo.

## 📂 Estructura del Proyecto

```
/backend
├── controllers/      # Lógica de negocio (auth, productos)
├── middleware/       # Middlewares personalizados (auth, uploads, validación)
├── models/           # Esquemas de Mongoose (User, Product)
├── public/           # Archivos estáticos (CSS, JS del cliente)
├── routes/           # Definición de rutas de la API
├── uploads/          # Directorio para imágenes subidas
├── views/            # Plantillas de Handlebars (.hbs)
│   ├── layouts/      # Layouts principales (main, auth)
│   ├── partials/     # Componentes reutilizables (navbar)
│   └── ...           # Vistas específicas
├── .env              # Archivo de variables de entorno (no versionado)
├── app.js            # Archivo principal de configuración y arranque del servidor
└── package.json      # Dependencias y scripts del proyecto
```

## 🚀 Instalación y Puesta en Marcha

Sigue estos pasos para ejecutar el proyecto en tu máquina local.

1.  **Clonar el repositorio:**
    ```bash
    git clone <https://github.com/jbenalcazarm1/unit2_backend.git>
    cd backend
    ```

2.  **Instalar dependencias:**
    Puedes usar `npm`, `yarn` o `bun`.
    ```bash
    bun install
    ```

3.  **Configurar las variables de entorno:**
    Crea un archivo `.env` en la raíz del directorio `/backend` y añade las siguientes variables. Puedes usar el archivo `.env.example` como guía.

    ```ini
    # Puerto del servidor
    PORT=8000

    # URI de conexión a tu base de datos MongoDB
    MONGO_URI=mongodb://localhost:27017/tuBaseDeDatos

    # Clave secreta para firmar las sesiones
    SESSION_SECRET=un_secreto
    ```

4.  **Ejecutar la aplicación:**
    El proyecto está configurado para usar `nodemon` y reiniciar el servidor ante cualquier cambio.
    ```bash
    npm run dev
    # o si usas bun
    bun dev
    ```

5.  **Abrir en el navegador:**
    La aplicación estará disponible en `http://localhost:8000`.

## 📜 Scripts Disponibles

- `bun dev`: Inicia el servidor en modo de desarrollo con `nodemon`.

---
*Proyecto desarrollado por Julian Benalcazar como parte de la Actividad 2.*