import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'
import { useAuth, useCart } from '../context/contexts'
import { friendlyError } from '../services/store'
export function CartWidget() {
  const { units } = useCart()
  return (
    <NavLink
      className="cart-link"
      to="/carrito"
      aria-label={`Carrito: ${units} unidades`}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        aria-hidden="true"
      >
        <path
          d="M3 3h2l2.5 12h11l2-8H6M9 20h.01M18 20h.01"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>Carrito</span>
      <b>{units}</b>
    </NavLink>
  )
}
export default function Navbar() {
  const { user, logout, loading } = useAuth()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  async function handleLogout() {
    setBusy(true)
    setError('')
    try {
      await logout()
    } catch (err) {
      setError(friendlyError(err))
    } finally {
      setBusy(false)
    }
  }
  return (
    <>
      <div className="top-bar">
        Café de especialidad · Una buena pausa, todos los días
      </div>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" to="/" aria-label="Café de Santi, inicio">
            <span className="brand-icon" aria-hidden="true">
              S.
            </span>
            <span>
              Café de Santi<small>TOSTADO CON PASIÓN</small>
            </span>
          </Link>
          <nav aria-label="Navegación principal">
            <NavLink to="/" end>
              Tienda
            </NavLink>
            <NavLink to="/categoria/cafes">Cafés</NavLink>
            <NavLink to="/categoria/accesorios">Accesorios</NavLink>
          </nav>
          <div className="header-actions">
            {loading ? (
              <span role="status">Verificando sesión…</span>
            ) : user ? (
              <div className="session">
                <span title={user.email}>{user.email}</span>
                <button
                  className="text-button"
                  onClick={handleLogout}
                  disabled={busy}
                >
                  {busy ? 'Saliendo…' : 'Cerrar sesión'}
                </button>
              </div>
            ) : (
              <NavLink to="/ingresar">Mi cuenta</NavLink>
            )}
            <CartWidget />
          </div>
        </div>
        {error && (
          <p role="alert" className="header-error">
            {error}
          </p>
        )}
      </header>
    </>
  )
}
