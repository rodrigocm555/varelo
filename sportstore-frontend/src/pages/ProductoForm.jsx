import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import { FaBox, FaSave, FaTrash, FaSyncAlt, FaTimes, FaInfoCircle, FaExclamationTriangle } from "react-icons/fa";

export default function ProductoForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [categorias, setCategorias] = useState([]);
  const [nuevaCatNombre, setNuevaCatNombre] = useState("");
  const [producto, setProducto] = useState({
    nombre: "", categoria_id: "", precio: 0, stock: 0, stock_minimo: 5, descripcion: "", imagen_url: "", estado: true
  });

  useEffect(() => {
    cargarCategorias();
    if (id) cargarProducto();
  }, [id]);

  const cargarCategorias = async () => {
    const res = await api.get("/categorias");
    setCategorias(res.data);
  };

  const cargarProducto = async () => {
    const res = await api.get(`/productos/${id}`);
    setProducto(res.data);
  };

  const handleInputChange = (e) => {
    setProducto({ ...producto, [e.target.name]: e.target.value });
  };

  const guardarProducto = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(producto).forEach(key => data.append(key, producto[key]));
    if (file) data.append("imagen", file);

    try {
      const config = { headers: { "Content-Type": "multipart/form-data" } };
      if (id) {
        await api.put(`/productos/${id}`, data, config);
      } else {
        await api.post("/productos", data, config);
      }
      navigate("/productos");
    } catch (error) {
      alert("Error al guardar el producto");
    }
  };
  const crearCategoria = async () => {
    if (!nuevaCatNombre) return;
    try {
      await api.post("/categorias", { nombre: nuevaCatNombre });
      setNuevaCatNombre("");
      cargarCategorias();
      alert("Categoría creada");
    } catch (error) {
      alert("Error al crear categoría");
    }
  };


  return (
    <div className="container-fluid p-4 bg-light min-vh-100">
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">Inicio</li>
          <li className="breadcrumb-item">Productos</li>
          <li className="breadcrumb-item active text-danger fw-bold">{id ? "Editar" : "Agregar"}</li>
        </ol>
      </nav>

      <div className="row">
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm rounded-4 p-4 mb-4">
            <div className="d-flex align-items-center mb-4">
              <div className="bg-danger p-3 rounded-circle text-white me-3"><FaBox size={24} /></div>
              <div><h4 className="mb-0 fw-bold">Información del Producto</h4></div>
            </div>
            <form onSubmit={guardarProducto}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Nombre*</label>
                <input name="nombre" value={producto.nombre} onChange={handleInputChange} className="form-control rounded-3" required />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Categoría*</label>
                <select name="categoria_id" value={producto.categoria_id} onChange={handleInputChange} className="form-select rounded-3" required>
                  <option value="">Seleccionar...</option>
                  {categorias.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Adjuntar Imagen</label>
                <input type="file" onChange={(e) => setFile(e.target.files[0])} className="form-control rounded-3" accept="image/*" />
              </div>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-semibold">Precio*</label>
                  <input name="precio" type="number" value={producto.precio} onChange={handleInputChange} className="form-control rounded-3" required />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-semibold">Stock*</label>
                  <input name="stock" type="number" value={producto.stock} onChange={handleInputChange} className="form-control rounded-3" required />
                </div>
              </div>
              <div className="mb-4">
                <label className="form-label fw-semibold">Descripción</label>
                <textarea name="descripcion" value={producto.descripcion} onChange={handleInputChange} className="form-control rounded-3" rows="3" />
              </div>
              <div className="d-flex gap-3">
                <button type="submit" className="btn btn-danger btn-lg px-5 rounded-3 fw-bold"><FaSave className="me-2" /> Guardar</button>
                <button type="button" onClick={() => navigate("/productos")} className="btn btn-outline-secondary btn-lg px-5 rounded-3 fw-bold">Volver</button>
              </div>
            </form>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card border-0 shadow-sm rounded-4 p-4 mb-4">
            <h5 className="fw-bold mb-3">Acciones</h5>
            <button className="btn btn-danger w-100 py-2 mb-3 rounded-3 fw-bold" disabled={!id}><FaSyncAlt className="me-2" /> Actualizar</button>
            <button type="button" onClick={() => navigate("/productos")} className="btn btn-outline-danger w-100 py-2 rounded-3 fw-bold" disabled={!id}><FaTrash className="me-2" /> Desactivar</button>
          </div>
          

{/* Nueva Categoría */}
          <div className="card border-0 shadow-sm rounded-4 p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold mb-0">Nueva Categoría</h5>
              <FaTimes className="text-muted cursor-pointer" />
            </div>
            <p className="text-muted small mb-4">Crea una nueva categoría para organizar productos.</p>
            
            <div className="mb-3">
              <label className="form-label small fw-bold text-muted">Nombre de la Categoría*</label>
              <input 
                value={nuevaCatNombre} onChange={(e) => setNuevaCatNombre(e.target.value)}
                className="form-control rounded-3" placeholder="Ej. Accesorios deportivos" 
              />
            </div>
            <div className="mb-4">
              <label className="form-label small fw-bold text-muted">Descripción (opcional)</label>
              <textarea className="form-control rounded-3" rows="3" placeholder="Ej. Gorras, medias..."></textarea>
            </div>
            <div className="d-flex gap-2">
              <button className="btn btn-outline-secondary w-50 rounded-3">Cancelar</button>
              <button onClick={crearCategoria} className="btn btn-danger w-50 rounded-3">
                <FaSave className="me-1" /> Guardar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}