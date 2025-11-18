import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Probar conexión inicial
(async () => {
  try {
    const [result] = await db.query("SELECT NOW() AS fecha");
    console.log(`✅ Conectado a MySQL correctamente (${result[0].fecha})`);
  } catch (error) {
    console.error("❌ Error al conectar con MySQL:", error.message);
  }
})();

export default db;
