// backend/routes/usuarios.js
import express from "express";
import jwt from "jsonwebtoken";
import db from "../db/conexion.js";

const router = express.Router();

// 🔑 Login (por correo y password)
router.post("/login", async (req, res) => {
  const { correo, password } = req.body;

  try {
    const [rows] = await db.query(
      "SELECT * FROM usuarios WHERE correo = ? AND password = ?",
      [correo, password]
    );

    if (rows.length === 0) {
      return res.status(401).json({ error: "Credenciales incorrectas" });
    }

    const user = rows[0];

    // Generar token
    const token = jwt.sign(
      { id: user.id, nombre: user.nombre, rol: user.rol },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.json({
      mensaje: "Login exitoso",
      token,
      usuario: { id: user.id, nombre: user.nombre, rol: user.rol },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
