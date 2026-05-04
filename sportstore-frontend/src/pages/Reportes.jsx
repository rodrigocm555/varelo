import { useState } from "react";
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { FaBell, FaChevronDown, FaBox, FaArrowDown, FaCheckCircle, FaMoneyBillWave, FaChartLine } from "react-icons/fa";

export default function Reportes() {
  const [selectedDateRange, setSelectedDateRange] = useState("24 may. 2025 - 24 jun. 2025");

  // Mock data for demonstration
  const inventoryValueData = [
    { date: "24 may", value: 38500 },
    { date: "31 may", value: 39200 },
    { date: "7 jun", value: 40100 },
    { date: "14 jun", value: 42350 },
    { date: "21 jun", value: 45680 },
  ];

  const categoryData = [
    { name: "Calzado", value: 35, percentage: 35 },
    { name: "Ropa", value: 28, percentage: 28 },
    { name: "Accesorios", value: 20, percentage: 20 },
    { name: "Balones", value: 12, percentage: 12 },
    { name: "Otros", value: 5, percentage: 5 },
  ];

  const movementsData = [
    { name: "Entradas", value: 45, percentage: 45 },
    { name: "Salidas", value: 30, percentage: 30 },
    { name: "Ajustes", value: 15, percentage: 15 },
    { name: "Devoluciones", value: 10, percentage: 10 },
  ];

  const lowStockProducts = [
    { name: "Zapatillas Nike Air Max", stock: 3, minStock: 10, status: "Crítico" },
    { name: "Balón Adidas Telstar", stock: 8, minStock: 15, status: "Bajo" },
    { name: "Camiseta Puma Dry", stock: 5, minStock: 12, status: "Crítico" },
    { name: "Raqueta Tennis Pro", stock: 2, minStock: 8, status: "Crítico" },
    { name: "Guantes Keeper Elite", stock: 9, minStock: 20, status: "Bajo" },
  ];

  const topSellingProducts = [
    { name: "Zapatillas Nike Air Max", quantity: 145 },
    { name: "Balón Adidas Telstar", quantity: 98 },
    { name: "Camiseta Puma Dry", quantity: 87 },
    { name: "Pantalón Adidas Tech", quantity: 76 },
    { name: "Medias Deportivas Pro", quantity: 65 },
  ];

  const COLORS = ["#dc3545", "#212529", "#198754", "#ffc107", "#0dcaf0"];

  return (
    <div className="container-fluid p-4 bg-light" style={{ minHeight: '100vh' }}>
      {/* Header Section */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h2 fw-bold mb-1">Reportes</h1>
          <p className="text-muted mb-0">Dashboard &gt; Reportes</p>
        </div>
        <div className="d-flex align-items-center gap-3">
          {/* Date Range Picker */}
          <div className="border rounded px-3 py-2 bg-white">
            <span className="small text-muted">{selectedDateRange}</span>
          </div>
          {/* Notifications */}
          <div className="position-relative">
            <button className="btn btn-light border rounded-circle p-2">
              <FaBell className="text-muted" />
            </button>
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              3
            </span>
          </div>
          {/* Admin Dropdown */}
          <div className="d-flex align-items-center gap-2 border rounded px-3 py-2 bg-white">
            <div className="bg-danger text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px' }}>
              A
            </div>
            <span className="small fw-medium">Admin</span>
            <FaChevronDown className="text-muted small" />
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <SummaryCard 
            title="TOTAL PRODUCTOS"
            value="256"
            change="+8.5%"
            icon={<FaBox />}
            color="danger"
          />
        </div>
        <div className="col-md-3">
          <SummaryCard 
            title="STOCK BAJO"
            value="18"
            change="+12.0%"
            icon={<FaArrowDown />}
            color="warning"
          />
        </div>
        <div className="col-md-3">
          <SummaryCard 
            title="PRODUCTOS EN STOCK"
            value="238"
            change="+5.6%"
            icon={<FaCheckCircle />}
            color="success"
          />
        </div>
        <div className="col-md-3">
          <SummaryCard 
            title="VALOR TOTAL INVENTARIO"
            value="S/ 45,680.00"
            change="+7.3%"
            icon={<FaMoneyBillWave />}
            color="info"
          />
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="row g-4 mb-4">
        {/* Inventory Value Chart */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">Valor del inventario</h5>
              <div style={{ height: '300px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={inventoryValueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                      dataKey="date" 
                      tick={{ fontSize: 12 }}
                      stroke="#6c757d"
                    />
                    <YAxis 
                      tick={{ fontSize: 12 }}
                      stroke="#6c757d"
                      tickFormatter={(value) => `S/ ${value.toLocaleString()}`}
                    />
                    <Tooltip 
                      formatter={(value) => [`S/ ${value.toLocaleString()}`, 'Valor']}
                      contentStyle={{ 
                        border: 'none', 
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                        borderRadius: '8px'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="value" 
                      stroke="#dc3545" 
                      strokeWidth={3}
                      dot={{ fill: '#dc3545', r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Products by Category Chart */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">Productos por categoría</h5>
              <div style={{ height: '200px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              {/* Legend */}
              <div className="mt-3">
                {categoryData.map((cat, i) => (
                  <div key={i} className="d-flex justify-content-between align-items-center mb-2 small">
                    <span className="d-flex align-items-center">
                      <span className="me-2" style={{ 
                        display: 'inline-block', 
                        width: '8px', 
                        height: '8px', 
                        borderRadius: '50%', 
                        backgroundColor: COLORS[i % COLORS.length] 
                      }}></span>
                      {cat.name}
                    </span>
                    <span className="fw-bold">{cat.value} ({cat.percentage}%)</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="row g-4 mb-4">
        {/* Low Stock Products Table */}
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">Productos con stock bajo</h5>
              <div className="table-responsive">
                <table className="table table-borderless align-middle">
                  <thead className="text-muted small text-uppercase">
                    <tr>
                      <th>Producto</th>
                      <th>Stock actual</th>
                      <th>Stock mínimo</th>
                      <th>Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lowStockProducts.map((product, index) => (
                      <tr key={index} className="border-top">
                        <td className="py-3 fw-medium">{product.name}</td>
                        <td className="text-danger fw-bold">{product.stock}</td>
                        <td className="text-muted">{product.minStock}</td>
                        <td>
                          <span className={`badge rounded-pill px-3 ${
                            product.status === 'Crítico' ? 'bg-danger' : 'bg-warning'
                          }`}>
                            {product.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Inventory Movements Chart */}
        <div className="col-lg-5">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">Movimientos de inventario</h5>
              <div style={{ height: '200px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={movementsData}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {movementsData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              {/* Legend */}
              <div className="mt-3">
                {movementsData.map((movement, i) => (
                  <div key={i} className="d-flex justify-content-between align-items-center mb-2 small">
                    <span className="d-flex align-items-center">
                      <span className="me-2" style={{ 
                        display: 'inline-block', 
                        width: '8px', 
                        height: '8px', 
                        borderRadius: '50%', 
                        backgroundColor: COLORS[i % COLORS.length] 
                      }}></span>
                      {movement.name}
                    </span>
                    <span className="fw-bold">{movement.value} ({movement.percentage}%)</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Selling Products */}
      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">Top productos más vendidos</h5>
              <div className="list-group list-group-flush">
                {topSellingProducts.map((product, index) => (
                  <div key={index} className="list-group-item border-0 px-0 py-3 d-flex align-items-center">
                    <div className="bg-danger text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '32px', height: '32px', fontSize: '0.8rem' }}>
                      {index + 1}
                    </div>
                    <div className="flex-grow-1">
                      <p className="mb-0 fw-medium">{product.name}</p>
                      <p className="mb-0 text-muted small">{product.quantity} unidades vendidas</p>
                    </div>
                    <FaChartLine className="text-success" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Empty space for balance */}
        <div className="col-lg-6">
          {/* Can add additional charts or metrics here */}
        </div>
      </div>
    </div>
  );
}

// Summary Card Component
function SummaryCard({ title, value, change, icon, color }) {
  return (
    <div className="card border-0 shadow-sm rounded-4 h-100">
      <div className="card-body p-3">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div className={`bg-${color}-subtle text-${color} rounded-circle d-flex align-items-center justify-content-center`} style={{ width: '40px', height: '40px' }}>
            {icon}
          </div>
          <span className="badge bg-success rounded-pill px-2 py-1 small">
            {change}
          </span>
        </div>
        <h3 className="fw-bold mb-1">{value}</h3>
        <p className="text-muted mb-0 small">{title}</p>
      </div>
    </div>
  );
}
