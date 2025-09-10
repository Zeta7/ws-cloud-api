const { io } = require("socket.io-client");

const socket = io("http://localhost:4000", {
  transports: ["websocket"],
});

socket.on("connect", () => {
  console.log("Conectado al servidor con id:", socket.id);
});

socket.on("disconnect", () => {
  console.log("Desconectado");
});

socket.on("message.created", (data) => {
  console.log("Nuevo mensaje recibido:", data);
});
