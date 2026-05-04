const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

// Esto te dirá en la consola si funcionó o por qué falló
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error("❌ Error real en la conexión:", err.message);
  } else {
    console.log("✅ Conexión exitosa a Postgres");
  }
});

module.exports = pool;
