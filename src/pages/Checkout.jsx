import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth, useCart } from '../context/contexts'
import { EmptyCart, Loading, Notice } from '../components/UI'
import AccountForm from '../components/AccountForm'
import { createOrder, friendlyError, money } from '../services/store'
export default function Checkout() {
  const { user, loading, error: authError } = useAuth()
  const { cart, clear, total, units } = useCart()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [orderId, setOrderId] = useState('')
  const pending = useRef(false)
  async function submit(event) {
    event.preventDefault()
    if (pending.current) return
    const form = new FormData(event.currentTarget)
    const buyer = Object.fromEntries(
      ['name', 'phone', 'address', 'city', 'postalCode'].map((key) => [
        key,
        String(form.get(key) || '').trim(),
      ]),
    )
    if (Object.values(buyer).some((value) => !value)) {
      setError('Completá todos los datos de entrega.')
      return
    }
    pending.current = true
    setBusy(true)
    setError('')
    try {
      const id = await createOrder(user, buyer, cart)
      setOrderId(id)
      clear()
    } catch (err) {
      setError(friendlyError(err))
    } finally {
      pending.current = false
      setBusy(false)
    }
  }
  if (loading) return <Loading text="Verificando tu sesión…" />
  if (authError)
    return (
      <Notice title="No pudimos verificar tu sesión" error>
        <p>{authError}</p>
      </Notice>
    )
  if (orderId)
    return (
      <section className="page-section">
        <Notice title="¡Tu pedido está confirmado!">
          <p>
            Gracias por elegir Café de Santi. Guardá este número como
            comprobante de tu compra.
          </p>
          <p className="order-id">{orderId}</p>
          <p>La orden se registró correctamente y tu carrito ya está vacío.</p>
          <Link to="/" className="button">
            Volver a la tienda
          </Link>
        </Notice>
      </section>
    )
  if (!cart.length)
    return (
      <section className="page-section">
        <EmptyCart />
      </section>
    )
  return (
    <section className="page-section">
      <p className="eyebrow">EL ÚLTIMO PASO DE TU RITUAL</p>
      <h1>Finalizar compra</h1>
      {!user ? (
        <div className="form-card checkout-login">
          <h2>Ingresá para continuar</h2>
          <p>
            Tu carrito se conserva mientras iniciás sesión o creás tu cuenta.
          </p>
          <AccountForm from="/checkout" />
        </div>
      ) : (
        <div className="cart-layout">
          <form className="form-card form-stack" onSubmit={submit}>
            <h2>Datos de entrega</h2>
            <p>
              Comprás como <strong>{user.email}</strong>
            </p>
            <fieldset disabled={busy}>
              <label>
                Nombre y apellido
                <input
                  name="name"
                  required
                  maxLength={100}
                  autoComplete="name"
                />
              </label>
              <label>
                Teléfono
                <input
                  name="phone"
                  type="tel"
                  required
                  minLength={6}
                  maxLength={30}
                  autoComplete="tel"
                />
              </label>
              <label>
                Dirección
                <input
                  name="address"
                  required
                  maxLength={180}
                  autoComplete="street-address"
                />
              </label>
              <div className="form-row">
                <label>
                  Ciudad
                  <input
                    name="city"
                    required
                    maxLength={100}
                    autoComplete="address-level2"
                  />
                </label>
                <label>
                  Código postal
                  <input
                    name="postalCode"
                    required
                    maxLength={20}
                    autoComplete="postal-code"
                  />
                </label>
              </div>
            </fieldset>
            {error && (
              <p className="error-message" role="alert">
                {error}
              </p>
            )}
            <button className="button" disabled={busy}>
              {busy ? 'Guardando tu pedido…' : 'Confirmar pedido'}
            </button>
            <p className="muted">
              Se generará tu orden. No se realiza un cobro en línea.
            </p>
          </form>
          <aside className="order-summary">
            <h2>Tu pedido</h2>
            {cart.map((item) => (
              <div key={item.id}>
                <span>
                  {item.name} × {item.quantity}
                </span>
                <strong>{money(item.price * item.quantity)}</strong>
              </div>
            ))}
            <div>
              <span>Unidades</span>
              <span>{units}</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <strong>{money(total)}</strong>
            </div>
            <Link to="/carrito">Revisar carrito</Link>
          </aside>
        </div>
      )}
    </section>
  )
}
