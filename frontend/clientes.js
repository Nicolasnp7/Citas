const API_URL = "http://localhost:3000/api/clientes";
const form = document.getElementById("formCliente");
const tabla = document.getElementById("tablaClientes");

const token = localStorage.getItem("token");

if (!token) {
  alert("No tienes sesión activa. Redirigiendo al login...");
  window.location.href = "login.html";
}

let editando = false;
let idEditando = null;

// 🔔 Función para mostrar alertas animadas
function mostrarMensaje(texto, tipo = "exito") {
  const div = document.createElement("div");
  div.textContent = texto;
  div.className = `alerta ${tipo}`;
  document.body.appendChild(div);
  setTimeout(() => div.remove(), 2500);
}

// 🔄 Cargar clientes al iniciar
window.addEventListener("DOMContentLoaded", cargarClientes);

async function cargarClientes() {
  try {
    const res = await fetch(API_URL, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) throw new Error("No autorizado");
    const data = await res.json();

    tabla.innerHTML = "";

    data.forEach((cliente) => {
      const fila = document.createElement("tr");
      fila.innerHTML = `
        <td>${cliente.id}</td>
        <td>${cliente.nombre}</td>
        <td>${cliente.telefono}</td>
        <td>${cliente.email || "—"}</td>
        <td class="acciones">
          <button class="edit" onclick="editarCliente(${cliente.id}, '${cliente.nombre}', '${cliente.telefono}', '${cliente.email}')">Editar</button>
          <button class="delete" onclick="eliminarCliente(${cliente.id})">Eliminar</button>
        </td>
      `;
      tabla.appendChild(fila);
    });
  } catch (error) {
    mostrarMensaje("Error al cargar los clientes", "error");
    console.error(error);
  }
}

// 🧾 Guardar o actualizar cliente
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const cliente = {
    nombre: form.nombre.value,
    telefono: form.telefono.value,
    email: form.email.value,
  };

  const metodo = editando ? "PUT" : "POST";
  const url = editando ? `${API_URL}/${idEditando}` : API_URL;

  try {
    const res = await fetch(url, {
      method: metodo,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(cliente),
    });

    if (res.ok) {
      mostrarMensaje(
        editando
          ? "Cliente actualizado correctamente"
          : "Cliente agregado correctamente",
        "exito"
      );
      form.reset();
      editando = false;
      idEditando = null;
      cargarClientes();
    } else {
      mostrarMensaje("Error al guardar el cliente", "error");
    }
  } catch (error) {
    mostrarMensaje("Error de conexión con el servidor", "error");
    console.error(error);
  }
});

// ✏️ Editar cliente
function editarCliente(id, nombre, telefono, email) {
  form.nombre.value = nombre;
  form.telefono.value = telefono;
  form.email.value = email;
  idEditando = id;
  editando = true;
  mostrarMensaje("Editando cliente...", "exito");
}

// 🗑️ Eliminar cliente
async function eliminarCliente(id) {
  if (confirm("¿Seguro que deseas eliminar este cliente?")) {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        mostrarMensaje("Cliente eliminado correctamente", "exito");
        cargarClientes();
      } else {
        mostrarMensaje("Error al eliminar el cliente", "error");
      }
    } catch (error) {
      mostrarMensaje("Error de conexión con el servidor", "error");
      console.error(error);
    }
  }
}
