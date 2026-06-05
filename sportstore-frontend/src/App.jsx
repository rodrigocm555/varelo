import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Productos from "./pages/Productos";
import ProductoForm from "./pages/ProductoForm";
import Categorias from "./pages/Categorias";
import Reportes from "./pages/Reportes";
import Proveedores from "./pages/Proveedores";
import Ventas from "./pages/Ventas";
import Configuracion from "./pages/Configuracion";
import Usuarios from "./pages/Usuarios";

// Validador simple
const ProtectedRoute = ({ children }) => {
  const isAuth = localStorage.getItem('isAuthenticated') === 'true';
  return isAuth ? children : <Navigate to="/login" />;
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta de Login separada */}
        <Route path="/login" element={<Login />} />

        {/* Rutas Administrativas protegidas por el Layout */}
        <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route index element={<Dashboard />} />
          <Route path="productos" element={<Productos />} />
          <Route path="productos/nuevo" element={<ProductoForm />} />
          <Route path="productos/editar/:id" element={<ProductoForm />} />
          <Route path="categorias" element={<Categorias />} />
          <Route path="usuarios" element={<Usuarios />} />
          {/* <Route path="reportes" element={<Reportes />} /> */}
          <Route path="proveedores" element={<Proveedores />} />
          {/* <Route path="ventas" element={<Ventas />} /> */}
          {/* <Route path="config" element={<Configuracion />} /> */}
        </Route>

        {/* Redirección por defecto */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}