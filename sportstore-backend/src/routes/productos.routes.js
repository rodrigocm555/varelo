const router = require("express").Router();
const pool = require("../db");
const multer = require("multer");
const { createClient } = require('@supabase/supabase-js');

// Configuración de Supabase (Asegúrate de tener esto en tu .env)
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

// Configuración de Multer para procesar la imagen en memoria antes de subirla
const storage = multer.memoryStorage();
const upload = multer({ storage });

// 1. DASHBOARD ESTADÍSTICAS (Debe ir arriba para evitar errores 404)
router.get("/estadisticas/dashboard", async (req, res) => {
  try {
    const stats = await pool.query(`
      SELECT 
        (SELECT COUNT(*)::INT FROM productos WHERE estado = true) as total_productos,
        (SELECT COUNT(*)::INT FROM productos WHERE stock <= stock_minimo AND estado = true) as productos_stock_bajo,
        (SELECT COALESCE(SUM(precio * stock), 0)::FLOAT FROM productos WHERE estado = true) as valor_inventario
    `);
    
    // Si la base de datos responde, enviamos la primera fila
    res.json(stats.rows[0]);
  } catch (error) {
    // Esto imprimirá el error real en la terminal del backend para que lo veas
    console.error("Error detallado en dashboard:", error.message);
    res.status(500).json({ error: "Error al obtener estadísticas de la base de datos" });
  }
});

// 2. LISTAR TODO (Con filtros de búsqueda y categoría)
router.get("/", async (req, res) => {
    try {
        const { buscar, categoria } = req.query;
        let consulta = `
            SELECT p.*, c.nombre AS categoria
            FROM productos p
            JOIN categorias c ON p.categoria_id = c.id
            WHERE p.estado = true
        `;
        let valores = [];
        let indice = 1;

        if (buscar) {
            consulta += ` AND LOWER(p.nombre) LIKE LOWER($${indice})`;
            valores.push(`%${buscar}%`);
            indice++;
        }

        if (categoria) {
            consulta += ` AND p.categoria_id = $${indice}`;
            valores.push(categoria);
            indice++;
        }

        consulta += ` ORDER BY p.id`;
        const resultado = await pool.query(consulta, valores);
        res.json(resultado.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error consultando productos" });
    }
});

// 3. STOCK BAJO
router.get("/stock-bajo", async (req, res) => {
    try {
        const resultado = await pool.query(`
            SELECT p.*, c.nombre as categoria
            FROM productos p
            JOIN categorias c ON p.categoria_id = c.id
            WHERE p.stock <= p.stock_minimo AND p.estado = true
            ORDER BY p.stock
        `);
        res.json(resultado.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error consultando stock bajo" });
    }
});

// 4. LISTAR UNO ESPECÍFICO
router.get("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const resultado = await pool.query("SELECT * FROM productos WHERE id=$1", [id]);
        res.json(resultado.rows[0]);
    } catch (error) {
        res.status(500).json(error);
    }
});

// 5. CREAR PRODUCTO (Subida a Supabase Storage)
router.post("/", upload.single("imagen"), async (req, res) => {
    try {
        const { nombre, descripcion, precio, stock, stock_minimo, categoria_id } = req.body;
        let final_url = req.body.imagen_url || null;

        // Si hay un archivo adjunto, subirlo a Supabase
        if (req.file) {
            const fileName = `${Date.now()}_${req.file.originalname.replace(/\s+/g, '_')}`;
            const { data, error } = await supabase.storage
                .from('productos') // Asegúrate de que el bucket se llame 'productos'
                .upload(fileName, req.file.buffer, { contentType: req.file.mimetype });

            if (error) throw error;

            const { data: publicData } = supabase.storage.from('productos').getPublicUrl(fileName);
            final_url = publicData.publicUrl;
        }

        const resultado = await pool.query(
            `INSERT INTO productos (imagen_url, nombre, descripcion, precio, stock, stock_minimo, categoria_id)
             VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
            [final_url, nombre, descripcion, precio, stock, stock_minimo, categoria_id]
        );
        res.status(201).json(resultado.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al crear producto" });
    }
});

// 6. ACTUALIZAR PRODUCTO
router.put("/:id", upload.single("imagen"), async (req, res) => {
    try {
        const id = req.params.id;
        const { nombre, descripcion, precio, stock, stock_minimo, categoria_id, estado } = req.body;
        let final_url = req.body.imagen_url;

        if (precio < 0 || stock < 0) {
            return res.status(400).json({ error: "Valores negativos no permitidos" });
        }

        // Si se sube una nueva imagen
        if (req.file) {
            const fileName = `${Date.now()}_${req.file.originalname.replace(/\s+/g, '_')}`;
            const { error } = await supabase.storage
                .from('productos')
                .upload(fileName, req.file.buffer, { contentType: req.file.mimetype });

            if (error) throw error;
            const { data: publicData } = supabase.storage.from('productos').getPublicUrl(fileName);
            final_url = publicData.publicUrl;
        }

        const resultado = await pool.query(
            `UPDATE productos SET imagen_url=$1, nombre=$2, descripcion=$3, precio=$4, 
             stock=$5, stock_minimo=$6, categoria_id=$7, estado=$8 WHERE id=$9 RETURNING *`,
            [final_url, nombre, descripcion, precio, stock, stock_minimo, categoria_id, estado, id]
        );

        if (resultado.rows.length === 0) return res.status(404).json({ mensaje: "No encontrado" });
        res.json(resultado.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al actualizar" });
    }
});

// 7. ELIMINAR (DESACTIVAR) PRODUCTO
router.delete("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const resultado = await pool.query(
            "UPDATE productos SET estado=false WHERE id=$1 RETURNING *",
            [id]
        );
        if (resultado.rows.length === 0) return res.status(404).json({ mensaje: "No encontrado" });
        res.json({ mensaje: "Producto desactivado", producto: resultado.rows[0] });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al eliminar" });
    }
});

module.exports = router;