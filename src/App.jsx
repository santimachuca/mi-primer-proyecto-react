import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import AuthProvider from './context/AuthProvider'
import CartProvider from './context/CartProvider'
import Navbar from './components/Navbar'
import { Notice, RouteFocus } from './components/UI'
import { firebaseReady } from './services/firebase'
import Catalog from './pages/Catalog'
import Detail from './pages/Detail'
import Cart from './pages/Cart'
import Account from './pages/Account'
import Checkout from './pages/Checkout'

function ShopRoutes() {
  const { pathname } = useLocation()
  return (
    <Routes>
      <Route path="/" element={<Catalog key={pathname} />} />
      <Route
        path="/categoria/:categoryId"
        element={<Catalog key={pathname} />}
      />
      <Route path="/producto/:productId" element={<Detail key={pathname} />} />
      <Route path="/carrito" element={<Cart />} />
      <Route path="/ingresar" element={<Account />} />
      <Route path="/registro" element={<Account register />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route
        path="*"
        element={
          <section className="page-section">
            <Notice title="Esta página se tomó una pausa">
              <p>El enlace que buscás no existe.</p>
              <Link className="button" to="/">
                Volver a la tienda
              </Link>
            </Notice>
          </section>
        }
      />
    </Routes>
  )
}
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <a className="skip-link" href="#main-content">
            Saltar al contenido
          </a>
          <Navbar />
          <RouteFocus />
          <main id="main-content" tabIndex={-1}>
            {!firebaseReady ? (
              <section className="page-section">
                <Notice title="Estamos preparando nuestra tienda">
                  <p>
                    El catálogo todavía no está disponible. Volvé a visitarnos
                    pronto.
                  </p>
                </Notice>
              </section>
            ) : (
              <ShopRoutes />
            )}
          </main>
          <footer className="site-footer">
            <Link className="footer-brand" to="/">
              Café de Santi<span>Un buen café cambia tu día.</span>
            </Link>
            <div>
              <Link to="/categoria/cafes">Cafés de origen</Link>
              <Link to="/categoria/accesorios">Accesorios</Link>
              <Link to="/carrito">Tu carrito</Link>
            </div>
            <p>
              Hecho con React y mucho café.
              <br />
              Proyecto académico · Santiago Machuca
            </p>
          </footer>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
