const router = require("express").Router();
const pool = require("../db");

// 1. LISTAR TODOS LOS PROVEEDORES (Cambiado: Ahora muestra Activos e Inactivos)
router.get("/", async (req, res) => {
  try {
    // Eliminamos el "WHERE estado = true" para que la tabla de React reciba todo
    const resultado = await pool.query(
      "SELECT * FROM proveedores ORDER BY id ASC"
    );
    res.json(resultado.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener proveedores" });
  }
});

// 2. OBTENER UN PROVEEDOR POR ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const resultado = await pool.query(
      "SELECT * FROM proveedores WHERE id = $1",
      [id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ mensaje: "Proveedor no encontrado" });
    }
    res.json(resultado.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al buscar proveedor" });
  }
});

// 3. CREAR PROVEEDOR
router.post("/", async (req, res) => {
  try {
    const { nombre, contacto, telefono, email } = req.body;
    const resultado = await pool.query(
      `INSERT INTO proveedores (nombre, contacto, telefono, email) 
       VALUES ($1, $2, $3, $4) 
       RETURNING *`,
      [nombre, contacto, telefono, email]
    );
    res.status(201).json(resultado.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al crear proveedor" });
  }
});

// 4. ACTUALIZAR PROVEEDOR (Este maneja la activación/desactivación manual)
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, contacto, telefono, email, estado } = req.body;

    const resultado = await pool.query(
      `UPDATE proveedores 
       SET nombre = $1, contacto = $2, telefono = $3, email = $4, estado = $5
       WHERE id = $6 
       RETURNING *`,
      [nombre, contacto, telefono, email, estado, id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ mensaje: "Proveedor no encontrado" });
    }
    res.json(resultado.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al actualizar proveedor" });
  }
});

// 5. DESACTIVAR PROVEEDOR (Acceso rápido para desactivar)
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    
    // Mantiene la lógica de borrado lógico por seguridad[cite: 7, 8]
    const resultado = await pool.query(
      "UPDATE proveedores SET estado = false WHERE id = $1 RETURNING *",
      [id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ mensaje: "Proveedor no encontrado" });
    }
    res.json({ mensaje: "Proveedor desactivado correctamente", proveedor: resultado.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al desactivar proveedor" });
  }
});

module.exports = router;