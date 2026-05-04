import { useEffect, useState } from "react";
import api from "../services/api";
import { 
  FaSearch, FaTrash, FaPencilAlt, FaPlus, FaSave, FaCheck, FaExclamationTriangle,
  FaFutbol, FaTshirt, FaRunning, FaBox, FaListUl, FaCheckCircle, FaTimesCircle 
} from "react-icons/fa";

export default function Categorias() {
  const [categorias, setCategorias] = useState([]);
  const [buscar, setBuscar] = useState("");
  const [loading, setLoading] = useState(true);

  // Estados de Modales
  const [showModal, setShowModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  
  // Formulario
  const [editMode, setEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [formData, setFormData] = useState({ nombre: "", descripcion: "" });
  const [catToToggle, setCatToToggle] = useState(null);

  // Estadísticas de resumen
  const stats = {
    total: categorias.length,
    activas: categorias.filter(c => c.estado).length,
    inactivas: categorias.filter(c => !c.estado).length
  };

  useEffect(() => {
    cargarCategorias();
  }, []);

  const cargarCategorias = async () => {
    try {
      const res = await api.get("/categorias");
      setCategorias(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error al cargar categorías", error);
    }
  };

  const handleOpenModal = (cat = null) => {
    if (cat) {
      setEditMode(true);
      setSelectedId(cat.id);
      setFormData({ nombre: cat.nombre, descripcion: cat.descripcion || "" });
    } else {
      setEditMode(false);
      setFormData({ nombre: "", descripcion: "" });
    }
    setShowModal(true);
  };

  const guardarCategoria = async (e) => {
    e.preventDefault();
    try {
      if (editMode) {
        const original = categorias.find(c => c.id === selectedId);
        await api.put(`/categorias/${selectedId}`, { ...formData, estado: original.estado });
      } else {
        await api.post("/categorias", formData);
      }
      setShowModal(false);
      cargarCategorias();
    } catch (error) {
      alert("Error al procesar la solicitud");
    }
  };

  const handleOpenConfirm = (cat) => {
    setCatToToggle(cat);
    setShowConfirmModal(true);
  };

  const handleConfirmToggle = async () => {
    try {
      await api.put(`/categorias/${catToToggle.id}`, {
        ...catToToggle,
        estado: !catToToggle.estado
      });
      setShowConfirmModal(false);
      cargarCategorias();
    } catch (error) {
      console.error("Error al cambiar estado", error);
    }
  };

  const renderIcon = (nombre) => {
    const n = nombre.toLowerCase();
    const iconProps = { className: "text-danger fs-2" };
    if (n.includes("fútbol") || n.includes("futbol")) return <FaFutbol {...iconProps} />;
    if (n.includes("calzado") || n.includes("zapatilla")) return <FaRunning {...iconProps} />;
    if (n.includes("ropa")) return <FaTshirt {...iconProps} />;
    return <FaBox {...iconProps} />;
  };

  return (
    <div className="container-fluid p-4 bg-light min-vh-100">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="display-6 fw-bold mb-0">Gestión de Categorías</h1>
          <p className="text-muted">Administra los departamentos de tu inventario</p>
        </div>
        <button onClick={() => handleOpenModal()} className="btn btn-danger rounded-3 px-4 fw-bold shadow-sm">
          <FaPlus className="me-2" /> Agregar Categoría
        </button>
      </div>

      {/* Cuadros de Resumen */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-3 border-start border-primary border-5">
            <div className="d-flex align-items-center">
              <div className="bg-primary bg-opacity-10 p-3 rounded-3 me-3 text-primary">
                <FaListUl size={24} />
              </div>
              <div>
                <h6 className="text-muted mb-0 small uppercase fw-bold">Total Categorías</h6>
                <h3 className="fw-bold mb-0">{stats.total}</h3>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-3 border-start border-success border-5">
            <div className="d-flex align-items-center">
              <div className="bg-success bg-opacity-10 p-3 rounded-3 me-3 text-success">
                <FaCheckCircle size={24} />
              </div>
              <div>
                <h6 className="text-muted mb-0 small uppercase fw-bold">Activas</h6>
                <h3 className="fw-bold mb-0">{stats.activas}</h3>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-3 border-start border-secondary border-5">
            <div className="d-flex align-items-center">
              <div className="bg-secondary bg-opacity-10 p-3 rounded-3 me-3 text-secondary">
                <FaTimesCircle size={24} />
              </div>
              <div>
                <h6 className="text-muted mb-0 small uppercase fw-bold">Inactivas</h6>
                <h3 className="fw-bold mb-0">{stats.inactivas}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Buscador */}
      <div className="card border-0 shadow-sm p-3 mb-4 rounded-4">
        <div className="col-md-5">
          <div className="input-group shadow-sm rounded-3">
            <span className="input-group-text bg-white border-end-0"><FaSearch className="text-muted" /></span>
            <input
              value={buscar}
              onChange={(e) => setBuscar(e.target.value)}
              placeholder="Escribe para buscar una categoría..."
              className="form-control border-start-0 ps-0 shadow-none py-2"
            />
          </div>
        </div>
      </div>

      {/* Tabla */}
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="bg-light text-muted small text-uppercase">
              <tr>
                <th className="ps-4 py-3">Icono</th>
                <th>Nombre</th>
                <th>Descripción</th>
                <th className="text-center">Productos</th>
                <th>Estado</th>
                <th className="text-end pe-4">Acción</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {categorias.filter(c => c.nombre.toLowerCase().includes(buscar.toLowerCase())).map((cat) => (
                <tr key={cat.id} className="border-bottom">
                  <td className="ps-4 py-3">
                    <div className="bg-light rounded-3 d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px' }}>
                      {renderIcon(cat.nombre)}
                    </div>
                  </td>
                  <td><span className="fw-bold text-dark">{cat.nombre}</span></td>
                  <td className="text-muted small">{cat.descripcion || "Sin descripción"}</td>
                  <td className="text-center fw-bold">{cat.total_productos}</td>
                  <td>
                    <span className={`badge rounded-pill px-3 py-2 ${cat.estado ? 'bg-success-subtle text-success' : 'bg-secondary-subtle text-secondary'}`}>
                      {cat.estado ? "● Activo" : "○ Inactivo"}
                    </span>
                  </td>
                  <td className="text-end pe-4">
                    <div className="d-flex gap-2 justify-content-end">
                      <button onClick={() => handleOpenModal(cat)} className="btn btn-sm btn-outline-primary border-0 shadow-none"><FaPencilAlt /></button>
                      <button 
                        onClick={() => handleOpenConfirm(cat)} 
                        className={`btn btn-sm border-0 shadow-none ${cat.estado ? 'btn-outline-danger' : 'btn-outline-success'}`}
                      >
                        {cat.estado ? <FaTrash /> : <FaCheck />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL CREAR/EDITAR (Botones mejorados y alineados) */}
      {showModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 rounded-4 shadow-lg">
              <div className="modal-header border-0 pt-4 px-4">
                <h5 className="modal-title fw-bold text-dark">{editMode ? 'Actualizar Categoría' : 'Nueva Categoría'}</h5>
                <button type="button" className="btn-close shadow-none" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={guardarCategoria}>
                <div className="modal-body px-4">
                  <div className="mb-3">
                    <label className="form-label small fw-bold text-muted uppercase">Nombre*</label>
                    <input 
                      required value={formData.nombre}
                      onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                      className="form-control rounded-3 py-2 border shadow-sm" 
                      placeholder="Ej. Balones de competencia"
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-bold text-muted uppercase">Descripción</label>
                    <textarea 
                      value={formData.descripcion}
                      onChange={(e) => setFormData({...formData, descripcion: e.target.value})}
                      className="form-control rounded-3 border shadow-sm" rows="3" 
                      placeholder="Detalles adicionales..."
                    ></textarea>
                  </div>
                </div>
                <div className="modal-footer border-0 pb-4 px-4 pt-0 d-flex gap-3 mt-2">
                  <button 
                    type="button" 
                    onClick={() => setShowModal(false)} 
                    className="btn btn-secondary w-100 rounded-3 fw-bold py-2 shadow-sm"
                    style={{ backgroundColor: '#6c757d', border: 'none' }}
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit" 
                    className="btn btn-danger w-100 rounded-3 fw-bold py-2 shadow-sm"
                  >
                    <FaSave className="me-2" /> {editMode ? 'Actualizar' : 'Guardar'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* MINI-MODAL CONFIRMACIÓN */}
      {showConfirmModal && (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 1060 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg rounded-4 text-center p-4">
              <div className={`mb-3 rounded-circle d-flex align-items-center justify-content-center mx-auto ${catToToggle?.estado ? 'bg-danger-subtle text-danger' : 'bg-success-subtle text-success'}`} style={{ width: '60px', height: '60px' }}>
                {catToToggle?.estado ? <FaExclamationTriangle size={24} /> : <FaCheck size={24} />}
              </div>
              <h5 className="fw-bold">Confirmar cambio</h5>
              <p className="text-muted small">
                ¿Deseas cambiar el estado de <strong>{catToToggle?.nombre}</strong>?
              </p>
              <div className="d-flex gap-2 mt-3">
                <button className="btn btn-light w-100 fw-bold border py-2" onClick={() => setShowConfirmModal(false)}>Cancelar</button>
                <button 
                  className={`btn ${catToToggle?.estado ? 'btn-danger' : 'btn-success'} w-100 fw-bold py-2 shadow-sm`}
                  onClick={handleConfirmToggle}
                >Confirmar</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}