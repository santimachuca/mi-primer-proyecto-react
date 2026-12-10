import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import useProducts from '../hooks/useProducts'
import { useCart } from '../context/contexts'
import { Loading, Notice, ProductImage } from '../components/UI'
import { money } from '../services/store'
function ProductDetail({ product }) {
  const { cart, add } = useCart()
  const existing = cart.find((item) => item.id === product.id)?.quantity || 0
  const available = Math.max(0, product.stock - existing)
  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const selected = Math.min(quantity, available)
  function handleAdd() {
    const problem = add(product, selected)
    setError(problem)
    setMessage(
      problem
        ? ''
        : `Agregaste ${selected} ${selected === 1 ? 'unidad' : 'unidades'} al carrito.`,
    )
  }
  return (
    <div className="detail-grid">
      <div className="detail-art">
        <ProductImage product={product} />
      </div>
      <div className="detail-copy">
        <p className="eyebrow">{product.origin || 'SELECCIÓN SANTI'}</p>
        <h1>{product.name}</h1>
        <p className="detail-notes">{product.notes}</p>
        <p className="detail-price">{money(product.price)}</p>
        <p>{product.description}</p>
        <p className="stock-label">
          {product.stock
            ? `${product.stock} unidades disponibles${existing ? ` · ${existing} en tu carrito` : ''}`
            : 'Producto sin stock'}
        </p>
        {available > 0 ? (
          <>
            <div className="purchase-controls">
              <div className="quantity-control" aria-label="Cantidad">
                <button
                  aria-label="Restar una unidad"
                  disabled={selected <= 1}
                  onClick={() => setQuantity(selected - 1)}
                >
                  −
                </button>
                <output aria-live="polite">{selected}</output>
                <button
                  aria-label="Sumar una unidad"
                  disabled={selected >= available}
                  onClick={() => setQuantity(selected + 1)}
                >
                  +
                </button>
              </div>
              <button className="button" onClick={handleAdd}>
                Agregar al carrito
              </button>
            </div>
            <p className="muted">Subtotal: {money(selected * product.price)}</p>
          </>
        ) : (
          <p className="notice-inline">
            {product.stock
              ? 'Ya agregaste todo el stock disponible.'
              : 'Este producto estará de vuelta pronto.'}
          </p>
        )}
        {message && (
          <p role="status" className="success-message">
            {message} <Link to="/carrito">Ver carrito</Link>
          </p>
        )}
        {error && (
          <p role="alert" className="error-message">
            {error}
          </p>
        )}
        <Link className="small-link" to="/">
          Seguir explorando
        </Link>
      </div>
    </div>
  )
}
export default function Detail() {
  const { productId } = useParams()
  const [reload, setReload] = useState(0)
  const { data, loading, error } = useProducts(undefined, productId, reload)
  return (
    <section className="page-section">
      <p className="breadcrumbs">
        <Link to="/">Tienda</Link> / Detalle de producto
      </p>
      {loading ? (
        <Loading text="Buscando tu producto…" />
      ) : error ? (
        <Notice title="No pudimos cargar el producto" error>
          <p>{error}</p>
          <button
            className="button"
            onClick={() => setReload((value) => value + 1)}
          >
            Reintentar
          </button>
        </Notice>
      ) : data ? (
        <ProductDetail key={data.id} product={data} />
      ) : (
        <Notice title="Este producto no está disponible">
          <p>
            Puede que el enlace haya cambiado o que ya no esté en el catálogo.
          </p>
          <Link to="/" className="button">
            Volver a la tienda
          </Link>
        </Notice>
      )}
    </section>
  )
}
