import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { FaSearch, FaTrash, FaPencilAlt, FaPlus, FaCheck, FaExclamationTriangle } from "react-icons/fa";

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [buscar, setBuscar] = useState("");
  const [categoria, setCategoria] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedProd, setSelectedProd] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    cargarCategorias();
    cargarProductos();
  }, [buscar, categoria]); 

  const cargarCategorias = async () => {
    const res = await api.get("/categorias");
    setCategorias(res.data);
  };

  const cargarProductos = async () => {
    const res = await api.get(`/productos?buscar=${buscar}&categoria=${categoria}`);
    setProductos(res.data);
  };

  const openModal = (p) => {
    setSelectedProd(p);
    setShowModal(true);
  };

  const toggleEstado = async () => {
    try {
      await api.put(`/productos/${selectedProd.id}`, { ...selectedProd, estado: !selectedProd.estado });
      setShowModal(false);
      cargarProductos();
    } catch (error) { console.error(error); }
  };

  return (
    <div className="container-fluid p-4 bg-light min-vh-100">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div><h1 className="display-6 fw-bold mb-0">Productos</h1></div>
        <Link to="/productos/nuevo" className="btn btn-danger rounded-3 px-4 fw-bold"><FaPlus className="me-2" /> Agregar</Link>
      </div>

      <div className="card border-0 shadow-sm p-3 mb-4 rounded-4">
        <div className="row g-3">
          <div className="col-md-4">
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0"><FaSearch /></span>
              <input value={buscar} onChange={(e) => setBuscar(e.target.value)} placeholder="Buscar por nombre..." className="form-control border-start-0 shadow-none" />
            </div>
          </div>
          <div className="col-md-3">
            <select value={categoria} onChange={(e) => setCategoria(e.target.value)} className="form-select shadow-none">
              <option value="">Todas las Categorías</option>
              {categorias.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
        <table className="table table-hover align-middle mb-0">
          <thead className="bg-white">
            <tr className="text-muted small text-uppercase">
              <th className="ps-4 py-3">Imagen</th>
              <th>Producto</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Estado</th>
              <th className="text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => (
              <tr key={p.id}>
                <td className="ps-4">
                  {/* CAMBIO CLAVE: Usamos p.imagen_url directamente porque ya es una URL de Supabase */}
                  <img 
                    src={p.imagen_url || 'https://placehold.co/50?text=No+Image'} 
                    alt={p.nombre}
                    className="rounded-3 shadow-sm" 
                    style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                    onError={(e) => {
                        e.target.onerror = null; 
                        e.target.src = 'https://placehold.co/50?text=Error'; 
                    }}
                  />
                </td>
                <td>
                    <div className="fw-bold">{p.nombre}</div>
                    <small className="text-muted">{p.categoria}</small>
                </td>
                <td>${p.precio}</td>
                <td>{p.stock}</td>
                <td>
                  <span className={`badge rounded-pill ${p.estado ? 'bg-success-subtle text-success' : 'bg-secondary-subtle text-secondary'}`}>
                    {p.estado ? "● Activo" : "● Inactivo"}
                  </span>
                </td>
                <td className="text-center">
                  <button onClick={() => navigate(`/productos/editar/${p.id}`)} className="btn btn-light btn-sm me-2 border" title="Editar"><FaPencilAlt /></button>
                  <button onClick={() => openModal(p)} className={`btn btn-sm border ${p.estado ? 'text-danger' : 'text-success'}`} title={p.estado ? "Desactivar" : "Activar"}>
                    {p.estado ? <FaTrash /> : <FaCheck />}
                  </button>
                </td>
              </tr>
            ))}
            {productos.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-5 text-muted">No se encontraron productos.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mini Modal de Confirmación */}
      {showModal && (
        <div className="modal d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050}}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow rounded-4 p-4 text-center">
              <FaExclamationTriangle className="text-warning mb-3 d-flex m-auto" size={40} />
              <h5 className="fw-bold">¿Confirmar cambio?</h5>
              <p className="text-muted small">Vas a {selectedProd?.estado ? 'desactivar' : 'activar'} a <strong>{selectedProd?.nombre}</strong></p>
              <div className="d-flex gap-2 mt-3">
                <button className="btn btn-light w-100" onClick={() => setShowModal(false)}>No</button>
                <button className="btn btn-danger w-100" onClick={toggleEstado}>Sí</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}