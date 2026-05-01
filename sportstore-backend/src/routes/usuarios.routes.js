const router = require("express").Router();
const pool = require("../db");

// 1. LISTAR TODOS LOS USUARIOS
router.get("/", async (req, res) => {
  try {
    const resultado = await pool.query(
      "SELECT id, nombre, email, rol, estado, fecha_creacion FROM usuarios ORDER BY id"
    );
    res.json(resultado.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener usuarios" });
  }
});

// 2. OBTENER UN USUARIO POR ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const resultado = await pool.query(
      "SELECT id, nombre, email, rol, estado, fecha_creacion FROM usuarios WHERE id = $1",
      [id]
    );
    if (resultado.rows.length === 0) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }
    res.json(resultado.rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Error al buscar usuario" });
  }
});

// 3. CREAR USUARIO (Registro)
router.post("/", async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;
    const resultado = await pool.query(
      `INSERT INTO usuarios (nombre, email, password, rol) 
       VALUES ($1, $2, $3, $4) 
       RETURNING id, nombre, email, rol`,
      [nombre, email, password, rol || 'vendedor']
    );
    res.status(201).json(resultado.rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Error al crear usuario (el email ya podría existir)" });
  }
});

// 4. ACTUALIZAR USUARIO
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, email, rol, estado } = req.body;
    const resultado = await pool.query(
      `UPDATE usuarios 
       SET nombre = $1, email = $2, rol = $3, estado = $4
       WHERE id = $5 
       RETURNING id, nombre, email, rol, estado`,
      [nombre, email, rol, estado, id]
    );
    if (resultado.rows.length === 0) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }
    res.json(resultado.rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar usuario" });
  }
});

// 5. DESACTIVAR USUARIO (Borrado lógico)
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const resultado = await pool.query(
      "UPDATE usuarios SET estado = false WHERE id = $1 RETURNING *",
      [id]
    );
    if (resultado.rows.length === 0) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }
    res.json({ mensaje: "Usuario desactivado correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error al desactivar usuario" });
  }
});

module.exports = router;