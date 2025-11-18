const API_CLIENTES = "http://localhost:3000/api/clientes";
const API_SERVICIOS = "http://localhost:3000/api/servicios";
const API_CITAS = "http://localhost:3000/api/citas";
const token = localStorage.getItem("token");

if (!token) {
  window.location.href = "login.html";
}

const headers = { "Authorization": `Bearer ${token}` };

window.addEventListener("DOMContentLoaded", async () => {
  document.getElementById("fechaActual").textContent = new Date().toLocaleDateString("es-CO", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });

  try {
    const [clientes, servicios, citas] = await Promise.all([
      fetch(API_CLIENTES, { headers }).then(r => r.json()),
      fetch(API_SERVICIOS, { headers }).then(r => r.json()),
      fetch(API_CITAS, { headers }).then(r => r.json())
    ]);

    document.getElementById("totalClientes").textContent = clientes.length;
    document.getElementById("totalServicios").textContent = servicios.length;
    document.getElementById("totalCitas").textContent = citas.length;

    // Chart.js
    const ctx = document.getElementById("graficoCitas");
    const meses = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
    const conteoPorMes = Array(12).fill(0);

    citas.forEach(c => {
      const mes = new Date(c.fecha).getMonth();
      conteoPorMes[mes]++;
    });

    new Chart(ctx, {
      type: "bar",
      data: {
        labels: meses,
        datasets: [{
          label: "Citas por Mes",
          data: conteoPorMes,
          backgroundColor: [
            "#f9c8d0", "#a6d8ff", "#c8b6ff", "#ffd6a5", "#bde0fe", "#ffc8dd"
          ]
        }]
      },
      options: {
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true } }
      }
    });

  } catch (err) {
    console.error("Error al cargar estadísticas:", err);
  }
});

// Logout
document.getElementById("logout").addEventListener("click", () => {
  localStorage.clear();
  window.location.href = "login.html";
});
