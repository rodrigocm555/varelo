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

// 3. CREAR USUARIO
router.post("/", async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;

    if (!nombre || !email || !password) {
      return res.status(400).json({ error: "Nombre, email y contraseña son requeridos" });
    }

    const resultado = await pool.query(
      `INSERT INTO usuarios (nombre, email, password, rol) 
       VALUES ($1, $2, $3, $4) 
       RETURNING id, nombre, email, rol, estado, fecha_creacion`,
      [nombre, email, password, rol || "vendedor"]
    );
    res.status(201).json(resultado.rows[0]);
  } catch (error) {
    console.error(error);
    if (error.code === "23505") {
      return res.status(409).json({ error: "El email ya está registrado" });
    }
    res.status(500).json({ error: "Error al crear usuario" });
  }
});

// 4. ACTUALIZAR USUARIO (con opción de cambiar contraseña)
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, email, rol, estado, password } = req.body;

    let query, params;

    if (password && password.trim() !== "") {
      query = `UPDATE usuarios 
               SET nombre = $1, email = $2, rol = $3, estado = $4, password = $5
               WHERE id = $6 
               RETURNING id, nombre, email, rol, estado`;
      params = [nombre, email, rol, estado, password, id];
    } else {
      query = `UPDATE usuarios 
               SET nombre = $1, email = $2, rol = $3, estado = $4
               WHERE id = $5 
               RETURNING id, nombre, email, rol, estado`;
      params = [nombre, email, rol, estado, id];
    }

    const resultado = await pool.query(query, params);

    if (resultado.rows.length === 0) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }
    res.json(resultado.rows[0]);
  } catch (error) {
    console.error(error);
    if (error.code === "23505") {
      return res.status(409).json({ error: "El email ya está en uso" });
    }
    res.status(500).json({ error: "Error al actualizar usuario" });
  }
});

// 5. DESACTIVAR USUARIO (borrado lógico)
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const resultado = await pool.query(
      "UPDATE usuarios SET estado = false WHERE id = $1 RETURNING id, nombre, estado",
      [id]
    );
    if (resultado.rows.length === 0) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }
    res.json({ mensaje: "Usuario desactivado correctamente", usuario: resultado.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al desactivar usuario" });
  }
});

// 6. REACTIVAR USUARIO
router.patch("/:id/activar", async (req, res) => {
  try {
    const { id } = req.params;
    const resultado = await pool.query(
      "UPDATE usuarios SET estado = true WHERE id = $1 RETURNING id, nombre, estado",
      [id]
    );
    if (resultado.rows.length === 0) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }
    res.json({ mensaje: "Usuario activado correctamente", usuario: resultado.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al activar usuario" });
  }
});

module.exports = router;
