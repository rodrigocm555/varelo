import { useState } from "react";
import { FaCog, FaUser, FaBell, FaShieldAlt, FaDatabase, FaSave, FaEdit, FaCamera, FaEnvelope, FaPhone, FaMapMarkerAlt, FaGlobe, FaDollarSign, FaLock, FaKey, FaClock, FaBan, FaSync, FaServer, FaTools, FaToggleOn, FaBox } from "react-icons/fa";

export default function Configuracion() {
  const [activeTab, setActiveTab] = useState("general");
  const [settings, setSettings] = useState({
    general: {
      nombreTienda: "Sport Store",
      email: "admin@sportstore.com",
      telefono: "+51 123 456 789",
      direccion: "Av. Principal 123, Lima, Perú",
      moneda: "PEN",
      idioma: "es"
    },
    notificaciones: {
      emailVentas: true,
      emailStockBajo: true,
      emailNuevosProductos: false,
      pushNotificaciones: true,
      sonidoAlertas: false
    },
    seguridad: {
      cambioContrasena: false,
      dobleFactor: false,
      sesionTimeout: 30,
      intentosFallidos: 3
    },
    sistema: {
      backupAutomatico: true,
      frecuenciaBackup: "diario",
      retencionDatos: 90,
      modoMantenimiento: false
    }
  });

  const handleSettingChange = (category, setting, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [setting]: value
      }
    }));
  };

  const tabs = [
    { id: "general", label: "General", icon: <FaCog /> },
    { id: "notificaciones", label: "Notificaciones", icon: <FaBell /> },
    { id: "seguridad", label: "Seguridad", icon: <FaShieldAlt /> },
    { id: "sistema", label: "Sistema", icon: <FaDatabase /> }
  ];

  return (
    <div className="container-fluid p-4 bg-light" style={{ minHeight: '100vh' }}>
      {/* Header */}
      <div className="mb-4">
        <h1 className="h2 fw-bold mb-1">Configuración</h1>
        <p className="text-muted">Ajustes y preferencias del sistema</p>
      </div>

      <div className="row">
        {/* Sidebar with User Profile */}
        <div className="col-md-3">
          {/* User Profile Card */}
          <div className="card border-0 shadow-sm rounded-4 mb-3">
            <div className="card-body text-center p-3">
              <div className="position-relative d-inline-block mb-3">
                <img 
                  src="https://ui-avatars.com/api/?name=Admin+Sport&bg=dc3545&color=fff" 
                  className="rounded-circle" 
                  width="80" 
                  alt="user" 
                />
                <button className="btn btn-sm btn-danger rounded-circle position-absolute bottom-0 end-0" style={{ width: '28px', height: '28px' }}>
                  <FaCamera className="small" />
                </button>
              </div>
              <h5 className="fw-bold mb-1">Admin Sport</h5>
              <p className="text-muted small mb-3">admin@sportstore.com</p>
              <button className="btn btn-sm btn-outline-danger w-100">
                <FaEdit className="me-2" /> Editar Perfil
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-3">
              <div className="nav flex-column nav-pills">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    className={`nav-link w-100 text-start mb-2 d-flex align-items-center gap-3 ${
                      activeTab === tab.id ? "bg-danger text-white" : "bg-light text-dark"
                    }`}
                    onClick={() => setActiveTab(tab.id)}
                    style={{ borderRadius: '8px', border: 'none' }}
                  >
                    <span>{tab.icon}</span>
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="col-md-9">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              {/* General Settings */}
              {activeTab === "general" && (
                <div>
                  <h5 className="fw-bold mb-4">Configuración General</h5>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label small text-muted">Nombre de la Tienda</label>
                      <input
                        type="text"
                        className="form-control"
                        value={settings.general.nombreTienda}
                        onChange={(e) => handleSettingChange("general", "nombreTienda", e.target.value)}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small text-muted">Email</label>
                      <input
                        type="email"
                        className="form-control"
                        value={settings.general.email}
                        onChange={(e) => handleSettingChange("general", "email", e.target.value)}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small text-muted">Teléfono</label>
                      <input
                        type="tel"
                        className="form-control"
                        value={settings.general.telefono}
                        onChange={(e) => handleSettingChange("general", "telefono", e.target.value)}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small text-muted">Dirección</label>
                      <input
                        type="text"
                        className="form-control"
                        value={settings.general.direccion}
                        onChange={(e) => handleSettingChange("general", "direccion", e.target.value)}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small text-muted">Moneda</label>
                      <select
                        className="form-select"
                        value={settings.general.moneda}
                        onChange={(e) => handleSettingChange("general", "moneda", e.target.value)}
                      >
                        <option value="PEN">Soles (PEN)</option>
                        <option value="USD">Dólares (USD)</option>
                        <option value="EUR">Euros (EUR)</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small text-muted">Idioma</label>
                      <select
                        className="form-select"
                        value={settings.general.idioma}
                        onChange={(e) => handleSettingChange("general", "idioma", e.target.value)}
                      >
                        <option value="es">Español</option>
                        <option value="en">English</option>
                        <option value="pt">Português</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Notifications Settings */}
              {activeTab === "notificaciones" && (
                <div>
                  <h5 className="fw-bold mb-4">Configuración de Notificaciones</h5>
                  <div className="row g-3">
                    <div className="col-12">
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={settings.notificaciones.emailVentas}
                          onChange={(e) => handleSettingChange("notificaciones", "emailVentas", e.target.checked)}
                        />
                        <label className="form-check-label">
                          <FaEnvelope className="me-2" />
                          Notificaciones por email de nuevas ventas
                        </label>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={settings.notificaciones.emailStockBajo}
                          onChange={(e) => handleSettingChange("notificaciones", "emailStockBajo", e.target.checked)}
                        />
                        <label className="form-check-label">
                          <FaBell className="me-2" />
                          Alertas de stock bajo por email
                        </label>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={settings.notificaciones.emailNuevosProductos}
                          onChange={(e) => handleSettingChange("notificaciones", "emailNuevosProductos", e.target.checked)}
                        />
                        <label className="form-check-label">
                          <FaBox className="me-2" />
                          Notificaciones de nuevos productos
                        </label>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={settings.notificaciones.pushNotificaciones}
                          onChange={(e) => handleSettingChange("notificaciones", "pushNotificaciones", e.target.checked)}
                        />
                        <label className="form-check-label">
                          <FaBell className="me-2" />
                          Notificaciones push en navegador
                        </label>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={settings.notificaciones.sonidoAlertas}
                          onChange={(e) => handleSettingChange("notificaciones", "sonidoAlertas", e.target.checked)}
                        />
                        <label className="form-check-label">
                          <FaBell className="me-2" />
                          Sonido de alertas
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Security Settings */}
              {activeTab === "seguridad" && (
                <div>
                  <h5 className="fw-bold mb-4">Configuración de Seguridad</h5>
                  <div className="row g-3">
                    <div className="col-12">
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={settings.seguridad.cambioContrasena}
                          onChange={(e) => handleSettingChange("seguridad", "cambioContrasena", e.target.checked)}
                        />
                        <label className="form-check-label">
                          <FaLock className="me-2" />
                          Requerir cambio de contraseña periódico
                        </label>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={settings.seguridad.dobleFactor}
                          onChange={(e) => handleSettingChange("seguridad", "dobleFactor", e.target.checked)}
                        />
                        <label className="form-check-label">
                          <FaKey className="me-2" />
                          Autenticación de dos factores
                        </label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small text-muted">
                        <FaClock className="me-1" />
                        Tiempo de sesión (minutos)
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        value={settings.seguridad.sesionTimeout}
                        onChange={(e) => handleSettingChange("seguridad", "sesionTimeout", parseInt(e.target.value))}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small text-muted">
                        <FaBan className="me-1" />
                        Intentos fallidos permitidos
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        value={settings.seguridad.intentosFallidos}
                        onChange={(e) => handleSettingChange("seguridad", "intentosFallidos", parseInt(e.target.value))}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* System Settings */}
              {activeTab === "sistema" && (
                <div>
                  <h5 className="fw-bold mb-4">Configuración del Sistema</h5>
                  <div className="row g-3">
                    <div className="col-12">
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={settings.sistema.backupAutomatico}
                          onChange={(e) => handleSettingChange("sistema", "backupAutomatico", e.target.checked)}
                        />
                        <label className="form-check-label">
                          <FaSync className="me-2" />
                          Backup automático
                        </label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small text-muted">Frecuencia de backup</label>
                      <select
                        className="form-select"
                        value={settings.sistema.frecuenciaBackup}
                        onChange={(e) => handleSettingChange("sistema", "frecuenciaBackup", e.target.value)}
                      >
                        <option value="diario">Diario</option>
                        <option value="semanal">Semanal</option>
                        <option value="mensual">Mensual</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small text-muted">
                        <FaServer className="me-1" />
                        Retención de datos (días)
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        value={settings.sistema.retencionDatos}
                        onChange={(e) => handleSettingChange("sistema", "retencionDatos", parseInt(e.target.value))}
                      />
                    </div>
                    <div className="col-12">
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={settings.sistema.modoMantenimiento}
                          onChange={(e) => handleSettingChange("sistema", "modoMantenimiento", e.target.checked)}
                        />
                        <label className="form-check-label text-danger">
                          <FaTools className="me-2" />
                          Modo mantenimiento (desactivará el acceso público)
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Save Button */}
              <div className="mt-4">
                <button className="btn btn-danger d-flex align-items-center gap-2">
                  <FaSave /> Guardar Cambios
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
