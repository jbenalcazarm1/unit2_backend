// Esperar a que el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", () => {
  // 1. Conectarse al servidor de Socket.io
  // (No necesitamos la URL, detecta el servidor del que se sirvió la página)
  const socket = io();

  // 2. Obtener referencias a los elementos del DOM
  const chatForm = document.getElementById("chat-form");
  const messageInput = document.getElementById("message-input");
  const chatWindow = document.getElementById("chat-window");

  // 3. ENVIAR MENSAJES: Escuchar el 'submit' del formulario
  chatForm.addEventListener("submit", (e) => {
    e.preventDefault(); // Evitar que la página se recargue

    const messageText = messageInput.value.trim();

    if (messageText) {
      // 3.1. Emitir el evento 'chat:message' al servidor (ver paso 5 del backend)
      socket.emit("chat:message", { text: messageText });

      // 3.2. Limpiar el input después de enviar
      messageInput.value = "";
      messageInput.focus();
    }
  });

  // 4. RECIBIR MENSAJES: Escuchar el evento 'chat:message' desde el servidor
  socket.on("chat:message", (data) => {
    // 4.1. Crear un nuevo elemento <li> para el mensaje
    const messageElement = document.createElement("li");

    // 4.2. Darle formato al mensaje
    messageElement.innerHTML = `<strong>${data.user}:</strong> ${data.text}`;

    // 4.3. (Opcional) Dar estilo a los mensajes del sistema
    if (data.user === "Sistema") {
      messageElement.classList.add("system-message");
    }

    // 4.4. Agregar el mensaje a la ventana
    chatWindow.appendChild(messageElement);

    // 4.5. (Opcional) Hacer scroll automático al final
    chatWindow.scrollTop = chatWindow.scrollHeight;
  });
});
