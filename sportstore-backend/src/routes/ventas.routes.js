const router = require("express").Router();
const pool = require("../db");

router.post("/", async (req, res) => {
    const client = await pool.connect(); // Usamos transacción para seguridad
    try {
        const { usuario_id, productos } = req.body; // productos: [{id, cantidad, precio}]
        await client.query('BEGIN');

        // 1. Calcular total y crear la venta
        const total = productos.reduce((sum, p) => sum + (p.cantidad * p.precio), 0);
        const ventaRes = await client.query(
            "INSERT INTO ventas (usuario_id, total) VALUES ($1, $2) RETURNING id",
            [usuario_id, total]
        );
        const ventaId = ventaRes.rows[0].id;

        // 2. Registrar detalles y actualizar stock
        for (let p of productos) {
            await client.query(
                "INSERT INTO detalle_ventas (venta_id, producto_id, cantidad, precio_unitario) VALUES ($1, $2, $3, $4)",
                [ventaId, p.id, p.cantidad, p.precio]
            );
            await client.query(
                "UPDATE productos SET stock = stock - $1 WHERE id = $2",
                [p.cantidad, p.id]
            );
        }

        await client.query('COMMIT');
        res.json({ mensaje: "Venta realizada", ventaId });
    } catch (err) {
        await client.query('ROLLBACK');
        res.status(500).json({ error: err.message });
    } finally { client.release(); }
});

module.exports = router;