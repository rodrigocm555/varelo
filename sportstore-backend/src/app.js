require("dotenv").config();

const express=require("express");
const cors=require("cors");

const app=express();

app.use(cors());
app.use(express.json());


const productosRoutes = require("./routes/productos.routes");

const categoriasRoutes = require("./routes/categorias.routes");

const usuariosRoutes = require("./routes/usuarios.routes");
const proveedoresRoutes = require("./routes/proveedores.routes");
const ventasRoutes = require("./routes/ventas.routes");
const reportesRoutes = require("./routes/reportes.routes");
const authRoutes = require("./routes/auth.routes");


app.use("/api/productos",productosRoutes);

app.use("/api/categorias",categoriasRoutes);

app.use("/api/auth", authRoutes);
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/proveedores", proveedoresRoutes);
app.use("/api/ventas", ventasRoutes);
app.use("/api/reportes", reportesRoutes);


app.get("/",(req,res)=>{
res.send("API tienda deportiva funcionando");
});


const PORT=process.env.PORT || 3000;

app.listen(PORT,()=>{
console.log("Servidor en puerto",PORT);
});