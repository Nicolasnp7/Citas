// backend/routes/citas.js
import express from "express";
import db from "../db/conexion.js";
import { verificarToken, soloAdmin } from "../middleware/auth.js";

const router = express.Router();

// ✅ Listar todas las citas (solo admin)
router.get("/", verificarToken, soloAdmin, async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT c.id, cl.nombre AS cliente, s.nombre AS servicio, c.fecha, c.hora,
             c.cliente_id, c.servicio_id
      FROM citas c
      JOIN clientes cl ON c.cliente_id = cl.id
      JOIN servicios s ON c.servicio_id = s.id
    `);
    res.json(rows);
  } catch (error) {
    console.error("❌ Error al obtener citas:", error);
    res.status(500).json({ error: error.message });
  }
});

// ✅ Crear cita (clientes autenticados o admin)
router.post("/", verificarToken, async (req, res) => {
  try {
    const { cliente_id, servicio_id, fecha, hora } = req.body;

    if (!cliente_id || !servicio_id || !fecha || !hora) {
      return res.status(400).json({ error: "Todos los campos son obligatorios" });
    }

    await db.query(
      "INSERT INTO citas (cliente_id, servicio_id, fecha, hora) VALUES (?, ?, ?, ?)",
      [cliente_id, servicio_id, fecha, hora]
    );

    res.json({ mensaje: "✅ Cita creada correctamente" });
  } catch (error) {
    console.error("❌ Error al crear cita:", error);
    res.status(500).json({ error: error.message });
  }
});

// ✅ Editar cita (solo admin)
router.put("/:id", verificarToken, soloAdmin, async (req, res) => {
  try {
    const { cliente_id, servicio_id, fecha, hora } = req.body;

    await db.query(
      "UPDATE citas SET cliente_id=?, servicio_id=?, fecha=?, hora=? WHERE id=?",
      [cliente_id, servicio_id, fecha, hora, req.params.id]
    );

    res.json({ mensaje: "✅ Cita actualizada correctamente" });
  } catch (error) {
    console.error("❌ Error al actualizar cita:", error);
    res.status(500).json({ error: error.message });
  }
});

// ✅ Eliminar cita (solo admin)
router.delete("/:id", verificarToken, soloAdmin, async (req, res) => {
  try {
    await db.query("DELETE FROM citas WHERE id=?", [req.params.id]);
    res.json({ mensaje: "🗑️ Cita eliminada correctamente" });
  } catch (error) {
    console.error("❌ Error al eliminar cita:", error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
