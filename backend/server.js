// backend/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./db/conexion.js";

// Rutas
import usuariosRoutes from "./routes/usuarios.js";
import clientesRoutes from "./routes/clientes.js";
import serviciosRoutes from "./routes/servicios.js";
import citasRoutes from "./routes/citas.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Registrar rutas
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/clientes", clientesRoutes);
app.use("/api/servicios", serviciosRoutes);
app.use("/api/citas", citasRoutes);

// Test de conexión
(async () => {
  try {
    const [result] = await db.query("SELECT 1 + 1 AS resultado");
    console.log("✅ Conexión a MySQL exitosa:", result[0].resultado);
  } catch (error) {
    console.error("❌ Error al conectar con MySQL:", error);
  }
})();

// Puerto
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en el puerto ${PORT}`);
});
