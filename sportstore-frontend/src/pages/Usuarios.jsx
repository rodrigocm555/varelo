import { useEffect, useState } from "react";
import api from "../services/api";
import {
  FaSearch, FaTrash, FaPencilAlt, FaPlus, FaSave,
  FaCheck, FaUser, FaUserShield, FaUserCog, FaUserTimes,
  FaUserCheck, FaEnvelope, FaCalendar, FaLock
} from "react-icons/fa";

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [buscar, setBuscar] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [exito, setExito] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [errorModal, setErrorModal] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [formData, setFormData] = useState({
    nombre: "", email: "", password: "", rol: "vendedor", estado: true
  });
  const [userToToggle, setUserToToggle] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const stats = {
    total: usuarios.length,
    activos: usuarios.filter(u => u.estado).length,
    inactivos: usuarios.filter(u => !u.estado).length,
    administradores: usuarios.filter(u => u.rol === "administrador").length,
    vendedores: usuarios.filter(u => u.rol === "vendedor").length,
  };

  useEffect(() => { cargarUsuarios(); }, []);

  const mostrarExito = (msg) => {
    setExito(msg);
    setTimeout(() => setExito(null), 3000);
  };

  const cargarUsuarios = async () => {
    try {
      setError(null);
      const res = await api.get("/usuarios");
      setUsuarios(res.data);
    } catch {
      setError("No se pudo conectar con el servidor.");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (user = null) => {
    setErrorModal(null);
    if (user) {
      setEditMode(true);
      setSelectedId(user.id);
      setFormData({ nombre: user.nombre, email: user.email, password: "", rol: user.rol, estado: user.estado });
    } else {
      setEditMode(false);
      setSelectedId(null);
      setFormData({ nombre: "", email: "", password: "", rol: "vendedor", estado: true });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setErrorModal(null);
    setEditMode(false);
    setSelectedId(null);
    setFormData({ nombre: "", email: "", password: "", rol: "vendedor", estado: true });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorModal(null);
    setSubmitting(true);
    try {
      if (editMode) {
        const payload = { nombre: formData.nombre, email: formData.email, rol: formData.rol, estado: formData.estado };
        if (formData.password.trim() !== "") payload.password = formData.password;
        await api.put(`/usuarios/${selectedId}`, payload);
        mostrarExito("Usuario actualizado correctamente");
      } else {
        await api.post("/usuarios", {
          nombre: formData.nombre,
          email: formData.email,
          password: formData.password,
          rol: formData.rol,
        });
        mostrarExito("Usuario creado correctamente");
      }
      handleCloseModal();
      cargarUsuarios();
    } catch (err) {
      setErrorModal(err.response?.data?.error || "Error al guardar el usuario");
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleEstado = (user) => {
    setUserToToggle(user);
    setShowConfirmModal(true);
  };

  const confirmToggleEstado = async () => {
    try {
      if (userToToggle.estado) {
        await api.delete(`/usuarios/${userToToggle.id}`);
        mostrarExito(`${userToToggle.nombre} desactivado`);
      } else {
        await api.patch(`/usuarios/${userToToggle.id}/activar`);
        mostrarExito(`${userToToggle.nombre} activado`);
      }
      setShowConfirmModal(false);
      setUserToToggle(null);
      cargarUsuarios();
    } catch {
      setError("No se pudo cambiar el estado del usuario");
      setShowConfirmModal(false);
    }
  };

  const usuariosFiltrados = usuarios.filter(u =>
    u.nombre.toLowerCase().includes(buscar.toLowerCase()) ||
    u.email.toLowerCase().includes(buscar.toLowerCase()) ||
    u.rol.toLowerCase().includes(buscar.toLowerCase())
  );

  if (loading) {
    return (
      <div className="container-fluid p-4 bg-light min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div className="spinner-border text-danger" role="status"></div>
          <p className="text-muted mt-3">Cargando usuarios...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid p-4 bg-light min-vh-100">

      {/* Cabecera */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="display-6 fw-bold mb-0">Usuarios</h1>
          <p className="text-muted mb-0">Gestión de usuarios del sistema</p>
        </div>
        <button onClick={() => handleOpenModal()} className="btn btn-danger rounded-3 px-4 fw-bold">
          <FaPlus className="me-2" />
          Agregar Usuario
        </button>
      </div>

      {/* Alertas */}
      {error && (
        <div className="alert alert-danger alert-dismissible rounded-3 mb-3" role="alert">
          {error}
          <button type="button" className="btn-close" onClick={() => setError(null)}></button>
        </div>
      )}
      {exito && (
        <div className="alert alert-success alert-dismissible rounded-3 mb-3" role="alert">
          {exito}
          <button type="button" className="btn-close" onClick={() => setExito(null)}></button>
        </div>
      )}

      {/* Estadísticas */}
      <div className="row g-3 mb-4">
        {[
          { label: "Total", value: stats.total, icon: <FaUser />, bg: "danger" },
          { label: "Activos", value: stats.activos, icon: <FaUserCheck />, bg: "success" },
          { label: "Inactivos", value: stats.inactivos, icon: <FaUserTimes />, bg: "secondary" },
          { label: "Administradores", value: stats.administradores, icon: <FaUserShield />, bg: "primary" },
          { label: "Vendedores", value: stats.vendedores, icon: <FaUserCog />, bg: "info" },
        ].map((stat) => (
          <div className="col-md-2" key={stat.label}>
            <div className="card border-0 shadow-sm rounded-3 p-3 bg-white">
              <div className="d-flex align-items-center">
                <div className={`bg-${stat.bg} bg-opacity-10 rounded-2 p-2 me-3`}>
                  <span className={`text-${stat.bg}`}>{stat.icon}</span>
                </div>
                <div>
                  <div className="fw-bold fs-5">{stat.value}</div>
                  <div className="text-muted small">{stat.label}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Buscador */}
      <div className="card border-0 shadow-sm p-3 mb-4 rounded-4">
        <div className="col-md-4">
          <div className="input-group">
            <span className="input-group-text bg-white border-end-0">
              <FaSearch />
            </span>
            <input
              value={buscar}
              onChange={(e) => setBuscar(e.target.value)}
              placeholder="Buscar por nombre, email o rol..."
              className="form-control border-start-0 shadow-none"
            />
          </div>
        </div>
      </div>

      {/* Tabla */}
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
        <table className="table table-hover align-middle mb-0">
          <thead className="bg-white">
            <tr className="text-muted small text-uppercase">
              <th className="ps-4 py-3">Usuario</th>
              <th>Email</th>
              <th>Rol</th>
              <th>Estado</th>
              <th>Fecha Creación</th>
              <th className="text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuariosFiltrados.map((usuario) => (
              <tr key={usuario.id}>
                <td className="ps-4">
                  <div className="d-flex align-items-center">
                    <div className={`rounded-circle p-2 me-3 ${usuario.rol === "administrador" ? "bg-primary bg-opacity-10" : "bg-info bg-opacity-10"}`}>
                      {usuario.rol === "administrador"
                        ? <FaUserShield className="text-primary" />
                        : <FaUserCog className="text-info" />}
                    </div>
                    <span className="fw-bold">{usuario.nombre}</span>
                  </div>
                </td>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <FaEnvelope className="text-muted" size={12} />
                    {usuario.email}
                  </div>
                </td>
                <td>
                  <span className={`badge rounded-pill ${usuario.rol === "administrador" ? "bg-primary bg-opacity-10 text-primary" : "bg-info bg-opacity-10 text-info"}`}>
                    {usuario.rol === "administrador" ? "👑 Administrador" : "🔧 Vendedor"}
                  </span>
                </td>
                <td>
                  <span className={`badge rounded-pill ${usuario.estado ? "bg-success-subtle text-success" : "bg-secondary-subtle text-secondary"}`}>
                    {usuario.estado ? "● Activo" : "● Inactivo"}
                  </span>
                </td>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <FaCalendar className="text-muted" size={12} />
                    {new Date(usuario.fecha_creacion).toLocaleDateString("es-ES")}
                  </div>
                </td>
                <td className="text-center">
                  <button onClick={() => handleOpenModal(usuario)} className="btn btn-light btn-sm me-2 border" title="Editar">
                    <FaPencilAlt />
                  </button>
                  <button
                    onClick={() => handleToggleEstado(usuario)}
                    className={`btn btn-sm border ${usuario.estado ? "text-danger" : "text-success"}`}
                    title={usuario.estado ? "Desactivar" : "Activar"}
                  >
                    {usuario.estado ? <FaTrash /> : <FaCheck />}
                  </button>
                </td>
              </tr>
            ))}
            {usuariosFiltrados.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-5 text-muted">
                  {buscar ? "No se encontraron usuarios con ese criterio." : "No hay usuarios registrados."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Crear/Editar */}
      {showModal && (
        <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow rounded-4">
              <div className="modal-header border-0 p-4">
                <h5 className="modal-title fw-bold">
                  {editMode ? "Editar Usuario" : "Nuevo Usuario"}
                </h5>
                <button type="button" className="btn-close" onClick={handleCloseModal}></button>
              </div>

              {errorModal && (
                <div className="alert alert-danger mx-4 mb-0 rounded-3 small">
                  {errorModal}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="modal-body px-4 pt-3">
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Nombre</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.nombre}
                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold d-flex align-items-center gap-2">
                      <FaLock size={12} />
                      {editMode ? "Nueva Contraseña (vacío = sin cambios)" : "Contraseña"}
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      required={!editMode}
                      placeholder={editMode ? "Dejar vacío para no cambiar" : ""}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Rol</label>
                    <select
                      className="form-select"
                      value={formData.rol}
                      onChange={(e) => setFormData({ ...formData, rol: e.target.value })}
                    >
                      <option value="vendedor">Vendedor</option>
                      <option value="administrador">Administrador</option>
                    </select>
                  </div>
                  {editMode && (
                    <div className="mb-3 form-check form-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="estadoSwitch"
                        checked={formData.estado}
                        onChange={(e) => setFormData({ ...formData, estado: e.target.checked })}
                      />
                      <label className="form-check-label fw-semibold" htmlFor="estadoSwitch">
                        Usuario Activo
                      </label>
                    </div>
                  )}
                </div>
                <div className="modal-footer border-0 p-4">
                  <button type="button" className="btn btn-light" onClick={handleCloseModal}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn btn-danger" disabled={submitting}>
                    {submitting
                      ? "Guardando..."
                      : (editMode ? "Actualizar" : "Crear")}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Modal Confirmación */}
      {showConfirmModal && (
        <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow rounded-4 p-4 text-center">
              <p className="fs-1 mb-2">⚠️</p>
              <h5 className="fw-bold">¿Confirmar cambio?</h5>
              <p className="text-muted small">
                Vas a {userToToggle?.estado ? "desactivar" : "activar"} a <strong>{userToToggle?.nombre}</strong>
              </p>
              <div className="d-flex gap-2 mt-3">
                <button className="btn btn-light w-100" onClick={() => setShowConfirmModal(false)}>
                  No
                </button>
                <button className="btn btn-danger w-100" onClick={confirmToggleEstado}>
                  Sí, confirmar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
