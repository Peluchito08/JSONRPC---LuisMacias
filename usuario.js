let usuarios = [];

let idCounter = 1;

function registrarMetodos(server) {
  // 🔹 CREATE
  server.addMethod("crearUsuario", ({ nombre, email }) => {
    const nuevoUsuario = { id: idCounter++, nombre, email };
    usuarios.push(nuevoUsuario);
    return { mensaje: "Usuario creado con éxito", usuario: nuevoUsuario };
  });

  // 🔹 READ (todos)
  server.addMethod("obtenerUsuarios", () => usuarios);

  // 🔹 READ (por ID)
  server.addMethod("obtenerUsuarioPorId", ({ id }) => {
    const usuario = usuarios.find(u => u.id === id);
    return usuario || { error: "Usuario no encontrado" };
  });

  // 🔹 UPDATE
  server.addMethod("actualizarUsuario", ({ id, nombre, email }) => {
    const usuario = usuarios.find(u => u.id === id);
    if (!usuario) return { error: "Usuario no encontrado" };
    if (nombre) usuario.nombre = nombre;
    if (email) usuario.email = email;
    return { mensaje: "Usuario actualizado", usuario };
  });

  // 🔹 DELETE
  server.addMethod("eliminarUsuario", ({ id }) => {
    const index = usuarios.findIndex(u => u.id === id);
    if (index === -1) return { error: "Usuario no encontrado" };
    const eliminado = usuarios.splice(index, 1);
    return { mensaje: "Usuario eliminado", usuario: eliminado[0] };
  });
}

module.exports = { registrarMetodos };
