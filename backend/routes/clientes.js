// backend/routes/clientes.js
import express from "express";
import db from "../db/conexion.js";
import { verificarToken, soloAdmin } from "../middleware/auth.js";

const router = express.Router();

// ✅ Ver todos los clientes (cualquier usuario autenticado)
router.get("/", verificarToken, async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM clientes");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Agregar cliente (solo admin)
router.post("/", verificarToken, soloAdmin, async (req, res) => {
  const { nombre, email, telefono } = req.body;
  try {
    await db.query(
      "INSERT INTO clientes (nombre, email, telefono) VALUES (?, ?, ?)",
      [nombre, email, telefono]
    );
    res.json({ mensaje: "Cliente agregado correctamente" });
  } catch (error) {
    console.error("❌ Error al agregar cliente:", error);
    res.status(500).json({ error: error.message });
  }
});

// ✅ Editar cliente (solo admin)
router.put("/:id", verificarToken, soloAdmin, async (req, res) => {
  const { nombre, email, telefono } = req.body;
  try {
    await db.query(
      "UPDATE clientes SET nombre=?, email=?, telefono=? WHERE id=?",
      [nombre, email, telefono, req.params.id]
    );
    res.json({ mensaje: "Cliente actualizado correctamente" });
  } catch (error) {
    console.error("❌ Error al actualizar cliente:", error);
    res.status(500).json({ error: error.message });
  }
});

// ✅ Eliminar cliente (solo admin)
router.delete("/:id", verificarToken, soloAdmin, async (req, res) => {
  try {
    await db.query("DELETE FROM clientes WHERE id=?", [req.params.id]);
    res.json({ mensaje: "Cliente eliminado correctamente" });
  } catch (error) {
    console.error("❌ Error al eliminar cliente:", error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
