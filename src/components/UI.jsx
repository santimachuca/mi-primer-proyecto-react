import { Link, useLocation } from 'react-router-dom'
import { useEffect, useRef } from 'react'
export function RouteFocus() {
  const { pathname } = useLocation()
  const last = useRef(pathname)
  useEffect(() => {
    if (last.current !== pathname) {
      window.scrollTo(0, 0)
      document.getElementById('main-content')?.focus()
      last.current = pathname
    }
  }, [pathname])
  return null
}
export function Loading({ text = 'Preparando tu café…' }) {
  return (
    <div className="state-panel" role="status">
      <span className="spinner" />
      <p>{text}</p>
    </div>
  )
}
export function Notice({ title, children, error = false }) {
  return (
    <section
      className={`notice ${error ? 'notice-error' : ''}`}
      role={error ? 'alert' : undefined}
    >
      <h2>{title}</h2>
      {children}
    </section>
  )
}
export function EmptyCart() {
  return (
    <Notice title="Tu próxima pausa empieza acá">
      <p>
        Todavía no agregaste productos al carrito. Encontrá un café para vos.
      </p>
      <Link className="button" to="/">
        Explorar cafés
      </Link>
    </Notice>
  )
}
export function ProductImage({ product }) {
  return (
    <img
      src={product.image || '/products/coffee.svg'}
      alt={product.name}
      loading="lazy"
      onError={(event) => {
        event.currentTarget.onerror = null
        event.currentTarget.src = '/products/coffee.svg'
      }}
    />
  )
}
