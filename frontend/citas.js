const API_URL = "http://localhost:3000/api/citas";
const CLIENTES_URL = "http://localhost:3000/api/clientes";
const SERVICIOS_URL = "http://localhost:3000/api/servicios";

const form = document.getElementById("formCita");
const tabla = document.getElementById("tablaCitas");
const selectCliente = document.getElementById("cliente");
const selectServicio = document.getElementById("servicio");

const token = localStorage.getItem("token");

if (!token) {
  alert("No tienes sesión activa. Redirigiendo al login...");
  window.location.href = "login.html";
}

let editando = false;
let idEditando = null;

// 🔔 Notificación visual
function mostrarMensaje(texto, tipo = "exito") {
  const div = document.createElement("div");
  div.textContent = texto;
  div.className = `alerta ${tipo}`;
  document.body.appendChild(div);
  setTimeout(() => div.remove(), 2500);
}

// 🚀 Inicialización
window.addEventListener("DOMContentLoaded", async () => {
  await cargarClientes();
  await cargarServicios();
  await cargarCitas();
});

// 📋 Cargar clientes
async function cargarClientes() {
  try {
    const res = await fetch(CLIENTES_URL, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();

    selectCliente.innerHTML = "<option value=''>Seleccionar cliente</option>";
    data.forEach((c) => {
      selectCliente.innerHTML += `<option value="${c.id}">${c.nombre}</option>`;
    });
  } catch (error) {
    mostrarMensaje("Error al cargar clientes", "error");
  }
}

// 💆‍♀️ Cargar servicios
async function cargarServicios() {
  try {
    const res = await fetch(SERVICIOS_URL, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();

    selectServicio.innerHTML = "<option value=''>Seleccionar servicio</option>";
    data.forEach((s) => {
      selectServicio.innerHTML += `<option value="${s.id}">${s.nombre}</option>`;
    });
  } catch (error) {
    mostrarMensaje("Error al cargar servicios", "error");
  }
}

// 📅 Cargar citas
async function cargarCitas() {
  try {
    const res = await fetch(API_URL, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();

    tabla.innerHTML = "";

    data.forEach((cita) => {
      const fila = document.createElement("tr");
      fila.innerHTML = `
        <td>${cita.id}</td>
        <td>${cita.cliente}</td>
        <td>${cita.servicio}</td>
        <td>${cita.fecha}</td>
        <td>${cita.hora}</td>
        <td class="acciones">
          <button class="edit" onclick="editarCita(${cita.id}, '${cita.cliente_id}', '${cita.servicio_id}', '${cita.fecha}', '${cita.hora}')">Editar</button>
          <button class="delete" onclick="eliminarCita(${cita.id})">Eliminar</button>
        </td>
      `;
      tabla.appendChild(fila);
    });
  } catch (error) {
    mostrarMensaje("Error al cargar citas", "error");
  }
}

// 💾 Crear o editar cita
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const cita = {
    cliente_id: parseInt(selectCliente.value),
    servicio_id: parseInt(selectServicio.value),
    fecha: form.fecha.value,
    hora: form.hora.value,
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
      body: JSON.stringify(cita),
    });

    if (res.ok) {
      mostrarMensaje(
        editando
          ? "Cita actualizada correctamente"
          : "Cita creada correctamente",
        "exito"
      );
      form.reset();
      editando = false;
      idEditando = null;
      await cargarCitas();
    } else {
      mostrarMensaje("Error al guardar la cita", "error");
    }
  } catch (error) {
    mostrarMensaje("Error de conexión con el servidor", "error");
  }
});

// ✏️ Editar cita
function editarCita(id, cliente_id, servicio_id, fecha, hora) {
  selectCliente.value = cliente_id;
  selectServicio.value = servicio_id;
  form.fecha.value = fecha;
  form.hora.value = hora;
  idEditando = id;
  editando = true;
  mostrarMensaje("Editando cita...", "exito");
}

// 🗑️ Eliminar cita
async function eliminarCita(id) {
  if (confirm("¿Seguro que deseas eliminar esta cita?")) {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        mostrarMensaje("Cita eliminada correctamente", "exito");
        await cargarCitas();
      } else {
        mostrarMensaje("Error al eliminar cita", "error");
      }
    } catch (error) {
      mostrarMensaje("Error de conexión con el servidor", "error");
    }
  }
}
