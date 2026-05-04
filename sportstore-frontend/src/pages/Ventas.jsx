import { useState } from "react";
import { FaPlus, FaSearch, FaShoppingCart, FaMoneyBillWave, FaBox, FaCalendarAlt } from "react-icons/fa";

export default function Ventas() {
  const [searchTerm, setSearchTerm] = useState("");
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");
  const [metodoPago, setMetodoPago] = useState("todos");
  const [estadoFiltro, setEstadoFiltro] = useState("todos");
  const [ventas] = useState([
    { id: 1, cliente: "Juan Pérez", producto: "Zapatillas Nike Air Max", cantidad: 2, total: 580.00, fecha: "2025-05-24", estado: "Completado" },
    { id: 2, cliente: "María García", producto: "Balón Adidas Telstar", cantidad: 1, total: 120.00, fecha: "2025-05-24", estado: "Pendiente" },
    { id: 3, cliente: "Carlos Rodríguez", producto: "Camiseta Puma Dry", cantidad: 3, total: 270.00, fecha: "2025-05-23", estado: "Completado" },
    { id: 4, cliente: "Ana Martínez", producto: "Pantalón Adidas Tech", cantidad: 1, total: 150.00, fecha: "2025-05-23", estado: "Completado" },
    { id: 5, cliente: "Luis Sánchez", producto: "Medias Deportivas Pro", cantidad: 5, total: 125.00, fecha: "2025-05-22", estado: "Cancelado" },
  ]);

  const filteredVentas = ventas.filter(venta => {
    const matchesSearch = venta.cliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       venta.producto.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       venta.estado.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDateRange = (!fechaInicio || venta.fecha >= fechaInicio) && 
                          (!fechaFin || venta.fecha <= fechaFin);
    
    const matchesMetodo = metodoPago === "todos" || venta.metodoPago === metodoPago;
    const matchesEstado = estadoFiltro === "todos" || venta.estado === estadoFiltro;
    
    return matchesSearch && matchesDateRange && matchesMetodo && matchesEstado;
  });

  const totalVentas = ventas.reduce((sum, venta) => sum + venta.total, 0);
  const ventasCompletadas = ventas.filter(v => v.estado === "Completado").length;

  return (
    <div className="container-fluid p-4 bg-light" style={{ minHeight: '100vh' }}>
      {/* Header */}
      <div className="mb-4">
        <h1 className="h2 fw-bold mb-1">Ventas</h1>
        <p className="text-muted">Gestión de ventas y transacciones</p>
      </div>

      {/* Stats Cards */}
      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-3">
              <div className="d-flex align-items-center gap-3">
                <div className="bg-danger-subtle text-danger rounded-circle d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px' }}>
                  <FaShoppingCart />
                </div>
                <div>
                  <h3 className="fw-bold mb-0">{ventas.length}</h3>
                  <p className="text-muted mb-0 small">Total Ventas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-3">
              <div className="d-flex align-items-center gap-3">
                <div className="bg-success-subtle text-success rounded-circle d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px' }}>
                  <FaMoneyBillWave />
                </div>
                <div>
                  <h3 className="fw-bold mb-0">S/ {totalVentas.toFixed(2)}</h3>
                  <p className="text-muted mb-0 small">Ingresos Totales</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-3">
              <div className="d-flex align-items-center gap-3">
                <div className="bg-info-subtle text-info rounded-circle d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px' }}>
                  <FaBox />
                </div>
                <div>
                  <h3 className="fw-bold mb-0">{ventasCompletadas}</h3>
                  <p className="text-muted mb-0 small">Completadas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-3">
              <div className="d-flex align-items-center gap-3">
                <div className="bg-warning-subtle text-warning rounded-circle d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px' }}>
                  <FaCalendarAlt />
                </div>
                <div>
                  <h3 className="fw-bold mb-0">Hoy</h3>
                  <p className="text-muted mb-0 small">Última venta</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-3">
          <div className="row g-3 align-items-end">
            <div className="col-md-3">
              <label className="form-label small text-muted">Fecha inicio</label>
              <input
                type="date"
                className="form-control"
                value={fechaInicio}
                onChange={(e) => setFechaInicio(e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label small text-muted">Fecha fin</label>
              <input
                type="date"
                className="form-control"
                value={fechaFin}
                onChange={(e) => setFechaFin(e.target.value)}
              />
            </div>
            <div className="col-md-2">
              <label className="form-label small text-muted">Método</label>
              <select
                className="form-select"
                value={metodoPago}
                onChange={(e) => setMetodoPago(e.target.value)}
              >
                <option value="todos">Todos los métodos</option>
                <option value="efectivo">Efectivo</option>
                <option value="tarjeta">Tarjeta</option>
                <option value="transferencia">Transferencia</option>
                <option value="yape">Yape</option>
              </select>
            </div>
            <div className="col-md-2">
              <label className="form-label small text-muted">Estado</label>
              <select
                className="form-select"
                value={estadoFiltro}
                onChange={(e) => setEstadoFiltro(e.target.value)}
              >
                <option value="todos">Todos los estados</option>
                <option value="Completado">Completado</option>
                <option value="Pendiente">Pendiente</option>
                <option value="Cancelado">Cancelado</option>
              </select>
            </div>
            <div className="col-md-2">
              <button className="btn btn-danger w-100">
                Filtros
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="row g-3 mb-4">
        <div className="col-md-8">
          <div className="input-group">
            <span className="input-group-text bg-white border-end-0">
              <FaSearch className="text-muted" />
            </span>
            <input
              type="text"
              className="form-control border-start-0"
              placeholder="Buscar venta..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="col-md-4">
          <button className="btn btn-danger w-100 d-flex align-items-center justify-content-center gap-2">
            <FaPlus /> Nueva Venta
          </button>
        </div>
      </div>

      {/* Ventas Table */}
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead className="text-muted small text-uppercase">
                <tr>
                  <th>ID</th>
                  <th>Cliente</th>
                  <th>Producto</th>
                  <th>Cantidad</th>
                  <th>Total</th>
                  <th>Fecha</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredVentas.length > 0 ? filteredVentas.map((venta) => (
                  <tr key={venta.id}>
                    <td className="fw-medium">{venta.id}</td>
                    <td className="fw-medium">{venta.cliente}</td>
                    <td>{venta.producto}</td>
                    <td>{venta.cantidad}</td>
                    <td className="fw-medium">S/ {venta.total.toFixed(2)}</td>
                    <td>{venta.fecha}</td>
                    <td>
                      <span className={`badge rounded-pill px-3 ${
                        venta.estado === 'Completado' ? 'bg-success' :
                        venta.estado === 'Pendiente' ? 'bg-warning' : 'bg-danger'
                      }`}>
                        {venta.estado}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <button className="btn btn-sm btn-outline-primary">Ver</button>
                        <button className="btn btn-sm btn-outline-danger">Cancelar</button>
                      </div>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="8" className="text-center py-4 text-muted">
                      No se encontraron ventas
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
