const router = require("express").Router();
const pool = require("../db");

router.get("/ventas-diarias", async (req, res) => {
    try {
        const resu = await pool.query(`
            SELECT DATE(fecha) as dia, SUM(total) as ingresos 
            FROM ventas 
            GROUP BY dia ORDER BY dia DESC LIMIT 7
        `);
        res.json(resu.rows);
    } catch (err) { res.status(500).json({error: err.message}); }
});

module.exports = router;