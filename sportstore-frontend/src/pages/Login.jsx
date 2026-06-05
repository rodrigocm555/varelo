import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaLock, FaEye, FaEyeSlash, FaShieldAlt } from 'react-icons/fa';
import api from '../services/api';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email, password });
      const { usuario } = res.data;
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('usuario', JSON.stringify(usuario));
      navigate('/');
    } catch (err) {
      const msg = err.response?.data?.error || 'No se pudo conectar con el servidor';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid vh-100 p-0 overflow-hidden bg-light">
      <div className="row g-0 h-100">

        {/* Lado izquierdo */}
        <div
          className="col-md-6 d-none d-md-flex flex-column justify-content-between p-5"
          style={{
            backgroundImage: "url('/varelologinnuevo.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            backgroundColor: '#000'
          }}
        >
          <div></div>
          <div className="d-flex align-items-center gap-2 opacity-50 small text-white">
            <FaShieldAlt /> Sistema de inventario - Tienda Deportiva
          </div>
        </div>

        {/* Lado derecho */}
        <div className="col-md-6 d-flex align-items-center justify-content-center p-4">
          <div className="card border-0 shadow-lg rounded-4 p-5" style={{ maxWidth: '520px', width: '100%' }}>

            <div className="text-center mb-4">
              <div className="bg-danger text-white d-inline-flex p-3 rounded-circle mb-3 shadow">
                <FaUser size={30} />
              </div>
              <h2 className="fw-bold">Bienvenido de nuevo</h2>
              <p className="text-muted">Inicia sesión para continuar</p>
            </div>

            {/* Error — sin íconos SVG mezclados con texto */}
            {error && (
              <div className="alert alert-danger rounded-3 small mb-3">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin}>
              <div className="mb-3">
                <label className="form-label fw-bold small text-uppercase text-muted" style={{ letterSpacing: '1px' }}>
                  Email
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-white border-end-0">
                    <FaUser className="text-muted" />
                  </span>
                  <input
                    type="email"
                    className="form-control border-start-0"
                    placeholder="correo@ejemplo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold small text-uppercase text-muted" style={{ letterSpacing: '1px' }}>
                  Contraseña
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-white border-end-0">
                    <FaLock className="text-muted" />
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="form-control border-start-0 border-end-0"
                    placeholder="Ingresa tu contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <span
                    className="input-group-text bg-white border-start-0"
                    style={{ cursor: 'pointer' }}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {/* ✅ Mismo tipo de nodo siempre — solo cambia cuál ícono */}
                    {showPassword ? <FaEyeSlash className="text-muted" /> : <FaEye className="text-muted" />}
                  </span>
                </div>
              </div>

              {/* ✅ Botón: un solo texto, sin nodos que aparecen/desaparecen */}
              <button
                type="submit"
                className="btn btn-danger w-100 rounded-pill py-2 fw-bold shadow-sm mt-3"
                disabled={loading}
              >
                {loading ? 'Verificando...' : 'Iniciar sesión'}
              </button>
            </form>

            <div className="text-center mt-4 pt-3 border-top">
              <p className="small text-muted mb-0">
                Acceso restringido al personal autorizado
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
