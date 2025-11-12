const { JSONRPCServer } = require("json-rpc-2.0");
const http = require("http");

// ======================
// 🔹 Datos y métodos CRUD
// ======================
let usuarios = [];
let idCounter = 1;

function registrarMetodos(server) {
  // CREATE
  server.addMethod("crearUsuario", ({ nombre, email }) => {
    const nuevoUsuario = { id: idCounter++, nombre, email };
    usuarios.push(nuevoUsuario);
    return { mensaje: "Usuario creado con éxito", usuario: nuevoUsuario };
  });

  // READ (todos)
  server.addMethod("obtenerUsuarios", () => usuarios);

  // READ (por ID)
  server.addMethod("obtenerUsuarioPorId", ({ id }) => {
    const usuario = usuarios.find(u => u.id === id);
    return usuario || { error: "Usuario no encontrado" };
  });

  // UPDATE
  server.addMethod("actualizarUsuario", ({ id, nombre, email }) => {
    const usuario = usuarios.find(u => u.id === id);
    if (!usuario) return { error: "Usuario no encontrado" };
    if (nombre) usuario.nombre = nombre;
    if (email) usuario.email = email;
    return { mensaje: "Usuario actualizado", usuario };
  });

  // DELETE
  server.addMethod("eliminarUsuario", ({ id }) => {
    const index = usuarios.findIndex(u => u.id === id);
    if (index === -1) return { error: "Usuario no encontrado" };
    const eliminado = usuarios.splice(index, 1);
    return { mensaje: "Usuario eliminado", usuario: eliminado[0] };
  });
}

// ======================
// 🖥️ Servidor JSON-RPC
// ======================
const server = new JSONRPCServer();
registrarMetodos(server);

const httpServer = http.createServer((req, res) => {
  if (req.method === "POST") {
    let body = "";

    req.on("data", chunk => (body += chunk.toString()));

    req.on("end", async () => {
      const jsonRPCRequest = JSON.parse(body);
      const jsonRPCResponse = await server.receive(jsonRPCRequest);

      if (jsonRPCResponse) {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(jsonRPCResponse));
      }
    });
  } else {
    res.writeHead(404);
    res.end();
  }
});

httpServer.listen(3000, () =>
  console.log("🚀 Servidor JSON-RPC CRUD corriendo en http://localhost:3000")
);
