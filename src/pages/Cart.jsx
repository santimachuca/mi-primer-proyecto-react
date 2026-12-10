import { Link } from 'react-router-dom'
import { useCart } from '../context/contexts'
import { EmptyCart, ProductImage } from '../components/UI'
import { money } from '../services/store'
export default function Cart() {
  const { cart, units, total, remove, clear } = useCart()
  return (
    <section className="page-section">
      <p className="eyebrow">TU SELECCIÓN</p>
      <h1>Tu carrito</h1>
      {!cart.length ? (
        <EmptyCart />
      ) : (
        <div className="cart-layout">
          <div>
            <div className="cart-items">
              {cart.map((item) => (
                <article className="cart-item" key={item.id}>
                  <Link className="cart-art" to={`/producto/${item.id}`}>
                    <ProductImage product={item} />
                  </Link>
                  <div>
                    <Link to={`/producto/${item.id}`}>
                      <h2>{item.name}</h2>
                    </Link>
                    <p>{money(item.price)} por unidad</p>
                    <p>Cantidad: {item.quantity}</p>
                    <button
                      className="text-button"
                      onClick={() => remove(item.id)}
                      aria-label={`Eliminar ${item.name}`}
                    >
                      Eliminar
                    </button>
                  </div>
                  <strong>{money(item.price * item.quantity)}</strong>
                </article>
              ))}
            </div>
            <div className="cart-links">
              <Link to="/">Seguir comprando</Link>
              <button className="text-button" onClick={clear}>
                Vaciar carrito
              </button>
            </div>
          </div>
          <aside className="order-summary">
            <p className="eyebrow">UN PASO MÁS CERCA</p>
            <h2>Resumen de compra</h2>
            <div>
              <span>Unidades</span>
              <span>{units}</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <strong>{money(total)}</strong>
            </div>
            <p>
              Coordinaremos la entrega con los datos que completes en el próximo
              paso.
            </p>
            <Link className="button" to="/checkout">
              Continuar con la compra
            </Link>
          </aside>
        </div>
      )}
    </section>
  )
}
