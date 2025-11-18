// backend/routes/servicios.js
import express from "express";
import db from "../db/conexion.js";
import { verificarToken, soloAdmin } from "../middleware/auth.js";

const router = express.Router();

// ✅ Listar servicios (solo usuarios autenticados)
router.get("/", verificarToken, async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM servicios");
    res.json(rows);
  } catch (error) {
    console.error("❌ Error al listar servicios:", error);
    res.status(500).json({ error: error.message });
  }
});

// ✅ Crear servicio (solo admin)
router.post("/", verificarToken, soloAdmin, async (req, res) => {
  const { nombre, precio, duracion } = req.body;
  try {
    await db.query(
      "INSERT INTO servicios (nombre, precio, duracion) VALUES (?, ?, ?)",
      [nombre, precio, duracion]
    );
    res.json({ mensaje: "Servicio agregado correctamente" });
  } catch (error) {
    console.error("❌ Error al agregar servicio:", error);
    res.status(500).json({ error: error.message });
  }
});

// ✅ Editar servicio (solo admin)
router.put("/:id", verificarToken, soloAdmin, async (req, res) => {
  const { nombre, precio, duracion } = req.body;
  try {
    await db.query(
      "UPDATE servicios SET nombre=?, precio=?, duracion=? WHERE id=?",
      [nombre, precio, duracion, req.params.id]
    );
    res.json({ mensaje: "Servicio actualizado correctamente" });
  } catch (error) {
    console.error("❌ Error al actualizar servicio:", error);
    res.status(500).json({ error: error.message });
  }
});

// ✅ Eliminar servicio (solo admin)
router.delete("/:id", verificarToken, soloAdmin, async (req, res) => {
  try {
    await db.query("DELETE FROM servicios WHERE id=?", [req.params.id]);
    res.json({ mensaje: "Servicio eliminado correctamente" });
  } catch (error) {
    console.error("❌ Error al eliminar servicio:", error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
