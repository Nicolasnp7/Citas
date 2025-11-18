const API_URL = "http://localhost:3000/api/servicios";
const form = document.getElementById("formServicio");
const tabla = document.getElementById("tablaServicios");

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

// 🔄 Cargar servicios al iniciar
window.addEventListener("DOMContentLoaded", cargarServicios);

async function cargarServicios() {
  try {
    const res = await fetch(API_URL, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) throw new Error("No autorizado");
    const data = await res.json();

    tabla.innerHTML = "";

    data.forEach((serv) => {
      const fila = document.createElement("tr");
      fila.innerHTML = `
        <td>${serv.id}</td>
        <td>${serv.nombre}</td>
        <td>$${serv.precio}</td>
        <td>${serv.duracion} min</td>
        <td class="acciones">
          <button class="edit" onclick="editarServicio(${serv.id}, '${serv.nombre}', ${serv.precio}, ${serv.duracion})">Editar</button>
          <button class="delete" onclick="eliminarServicio(${serv.id})">Eliminar</button>
        </td>
      `;
      tabla.appendChild(fila);
    });
  } catch (error) {
    mostrarMensaje("Error al cargar los servicios", "error");
    console.error(error);
  }
}

// 💾 Guardar o actualizar servicio
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const servicio = {
    nombre: form.nombre.value,
    precio: parseFloat(form.precio.value),
    duracion: parseInt(form.duracion.value),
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
      body: JSON.stringify(servicio),
    });

    if (res.ok) {
      mostrarMensaje(
        editando
          ? "Servicio actualizado correctamente"
          : "Servicio agregado correctamente",
        "exito"
      );
      form.reset();
      editando = false;
      idEditando = null;
      cargarServicios();
    } else {
      mostrarMensaje("Error al guardar el servicio", "error");
    }
  } catch (error) {
    mostrarMensaje("Error de conexión con el servidor", "error");
    console.error(error);
  }
});

// ✏️ Editar servicio
function editarServicio(id, nombre, precio, duracion) {
  form.nombre.value = nombre;
  form.precio.value = precio;
  form.duracion.value = duracion;
  idEditando = id;
  editando = true;
  mostrarMensaje("Editando servicio...", "exito");
}

// 🗑️ Eliminar servicio
async function eliminarServicio(id) {
  if (confirm("¿Seguro que deseas eliminar este servicio?")) {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        mostrarMensaje("Servicio eliminado correctamente", "exito");
        cargarServicios();
      } else {
        mostrarMensaje("Error al eliminar el servicio", "error");
      }
    } catch (error) {
      mostrarMensaje("Error de conexión con el servidor", "error");
      console.error(error);
    }
  }
}
