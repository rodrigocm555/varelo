import { useState, useEffect } from "react";
import { FaPlus, FaEdit, FaTrash, FaSearch, FaUsers, FaCheck, FaExclamationTriangle } from "react-icons/fa";
import api from "../services/api"; 

export default function Proveedores() {
  const [proveedores, setProveedores] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  
  // Estado para el Modal de Formulario (Crear/Editar)
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [formData, setFormData] = useState({
    nombre: "",
    contacto: "",
    telefono: "",
    email: ""
  });

  // Estado para el Mini-Modal de Confirmación (Activar/Desactivar)
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [providerToToggle, setProviderToToggle] = useState(null);

  // 1. Cargar datos reales de la base de datos
  const fetchProveedores = async () => {
    try {
      setLoading(true);
      const res = await api.get("/proveedores");
      setProveedores(res.data);
    } catch (error) {
      console.error("Error al cargar proveedores", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProveedores();
  }, []);

  // 2. Lógica del Formulario (Crear/Editar)
  const handleOpenModal = (proveedor = null) => {
    if (proveedor) {
      setEditMode(true);
      setSelectedId(proveedor.id);
      setFormData({
        nombre: proveedor.nombre,
        contacto: proveedor.contacto || "",
        telefono: proveedor.telefono || "",
        email: proveedor.email || ""
      });
    } else {
      setEditMode(false);
      setFormData({ nombre: "", contacto: "", telefono: "", email: "" });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editMode) {
        // Al editar mantenemos el estado actual
        const original = proveedores.find(p => p.id === selectedId);
        await api.put(`/proveedores/${selectedId}`, { ...formData, estado: original.estado });
      } else {
        await api.post("/proveedores", formData);
      }
      setShowModal(false);
      fetchProveedores();
    } catch (error) {
      alert("Error al procesar la solicitud");
    }
  };

  // 3. Lógica del Mini-Modal de Confirmación
  const handleOpenConfirm = (proveedor) => {
    setProviderToToggle(proveedor);
    setShowConfirmModal(true);
  };

  const handleConfirmToggle = async () => {
    if (!providerToToggle) return;
    try {
      await api.put(`/proveedores/${providerToToggle.id}`, {
        ...providerToToggle,
        estado: !providerToToggle.estado
      });
      setShowConfirmModal(false);
      fetchProveedores();
    } catch (error) {
      console.error("Error al cambiar estado", error);
    }
  };

  const filteredProveedores = proveedores.filter(p =>
    p.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container-fluid p-4 bg-light" style={{ minHeight: '100vh' }}>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h2 fw-bold mb-1 text-dark">Proveedores</h1>
          <p className="text-muted">Control centralizado de suministros</p>
        </div>
        <div className="bg-white p-2 px-3 rounded-3 shadow-sm border">
          <div className="d-flex align-items-center gap-2 text-danger">
            <FaUsers />
            <span className="fw-bold">{proveedores.length}</span>
            <span className="text-muted small">Registrados</span>
          </div>
        </div>
      </div>

      {/* Search and Actions */}
      <div className="row g-3 mb-4">
        <div className="col-md-8">
          <div className="input-group shadow-sm rounded-3 overflow-hidden">
            <span className="input-group-text bg-white border-end-0">
              <FaSearch className="text-muted" />
            </span>
            <input
              type="text"
              className="form-control border-start-0 py-2"
              placeholder="Buscar por nombre o correo..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="col-md-4">
          <button 
            onClick={() => handleOpenModal()}
            className="btn btn-danger w-100 py-2 d-flex align-items-center justify-content-center gap-2 shadow-sm fw-bold"
          >
            <FaPlus /> Nuevo Proveedor
          </button>
        </div>
      </div>

      {/* Tabla de Proveedores */}
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="bg-light text-muted small text-uppercase">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th>Proveedor</th>
                  <th>Contacto</th>
                  <th>Estado</th>
                  <th className="text-end px-4">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="5" className="text-center py-5 text-muted">Cargando proveedores...</td></tr>
                ) : filteredProveedores.length > 0 ? (
                  filteredProveedores.map((p) => (
                    <tr key={p.id}>
                      <td className="px-4 text-muted small">#{p.id}</td>
                      <td>
                        <div className="fw-bold text-dark">{p.nombre}</div>
                        <div className="small text-muted">{p.email || "Sin correo"}</div>
                      </td>
                      <td>
                        <div className="small fw-medium">{p.contacto || "N/A"}</div>
                        <div className="small text-muted">{p.telefono || "N/A"}</div>
                      </td>
                      <td>
                        <span className={`badge rounded-pill px-3 py-2 ${p.estado ? 'bg-success-subtle text-success' : 'bg-secondary-subtle text-secondary'}`}>
                          {p.estado ? "● Activo" : "○ Inactivo"}
                        </span>
                      </td>
                      <td className="text-end px-4">
                        <div className="d-flex gap-2 justify-content-end">
                          <button 
                            onClick={() => handleOpenModal(p)}
                            className="btn btn-sm btn-outline-primary border-0"
                            title="Editar"
                          >
                            <FaEdit size={18} />
                          </button>
                          <button 
                            onClick={() => handleOpenConfirm(p)}
                            className={`btn btn-sm border-0 ${p.estado ? 'btn-outline-danger' : 'btn-outline-success'}`}
                            title={p.estado ? "Desactivar" : "Activar"}
                          >
                            {p.estado ? <FaTrash size={16} /> : <FaCheck size={16} />}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="5" className="text-center py-5 text-muted">No se encontraron resultados</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* MODAL PRINCIPAL: Crear/Editar */}
      {showModal && (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg rounded-4">
              <div className="modal-header border-0 p-4 pb-0">
                <h5 className="fw-bold mb-0 text-dark">{editMode ? 'Actualizar Información' : 'Registrar Nuevo Proveedor'}</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body p-4">
                  <div className="mb-3">
                    <label className="form-label small fw-bold text-muted">Nombre de la Empresa</label>
                    <input 
                      type="text" className="form-control py-2 shadow-sm" required
                      value={formData.nombre} 
                      onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-bold text-muted">Nombre de Contacto</label>
                    <input 
                      type="text" className="form-control py-2 shadow-sm" 
                      value={formData.contacto} 
                      onChange={(e) => setFormData({...formData, contacto: e.target.value})}
                    />
                  </div>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label small fw-bold text-muted">Teléfono</label>
                      <input 
                        type="text" className="form-control py-2 shadow-sm" 
                        value={formData.telefono} 
                        onChange={(e) => setFormData({...formData, telefono: e.target.value})}
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label small fw-bold text-muted">Email</label>
                      <input 
                        type="email" className="form-control py-2 shadow-sm" 
                        value={formData.email} 
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>
                </div>
                <div className="modal-footer border-0 p-4 pt-0">
                  <button type="button" className="btn btn-light fw-bold" onClick={() => setShowModal(false)}>Cancelar</button>
                  <button type="submit" className="btn btn-danger px-4 fw-bold shadow-sm">
                    {editMode ? 'Actualizar Proveedor' : 'Guardar Proveedor'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* MINI-MODAL DE CONFIRMACIÓN: Activar/Desactivar */}
      {showConfirmModal && (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 1060 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg rounded-4">
              <div className="modal-body p-4 text-center">
                <div className={`mb-3 rounded-circle d-inline-flex align-items-center justify-content-center ${providerToToggle?.estado ? 'bg-danger-subtle text-danger' : 'bg-success-subtle text-success'}`} style={{ width: '60px', height: '60px' }}>
                  {providerToToggle?.estado ? <FaExclamationTriangle size={24} /> : <FaCheck size={24} />}
                </div>
                <h5 className="fw-bold text-dark">¿Confirmar acción?</h5>
                <p className="text-muted small mb-4">
                  Estás a punto de <strong>{providerToToggle?.estado ? 'desactivar' : 'activar'}</strong> al proveedor: <br /> 
                  <span className="text-dark fw-bold">{providerToToggle?.nombre}</span>
                </p>
                <div className="d-flex gap-2">
                  <button 
                    className="btn btn-light w-100 fw-bold border" 
                    onClick={() => setShowConfirmModal(false)}
                  >
                    No, volver
                  </button>
                  <button 
                    className={`btn ${providerToToggle?.estado ? 'btn-danger' : 'btn-success'} w-100 fw-bold shadow-sm`}
                    onClick={handleConfirmToggle}
                  >
                    Sí, {providerToToggle?.estado ? 'Desactivar' : 'Activar'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}