import { useState } from 'react'
import { Link, NavLink, useParams } from 'react-router-dom'
import useProducts from '../hooks/useProducts'
import { Loading, Notice, ProductImage } from '../components/UI'
import { money } from '../services/store'

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link className="product-art" to={`/producto/${product.id}`}>
        <ProductImage product={product} />
        <span className="product-tag">
          {product.category === 'accesorios' ? 'EL RITUAL' : 'CAFÉ DE ORIGEN'}
        </span>
      </Link>
      <div className="product-copy">
        <p className="eyebrow">{product.origin || 'Selección Santi'}</p>
        <h3>
          <Link to={`/producto/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="product-notes">{product.notes || product.description}</p>
        <div className="product-bottom">
          <strong>{money(product.price)}</strong>
          <Link className="small-link" to={`/producto/${product.id}`}>
            Ver producto
          </Link>
        </div>
        {product.stock === 0 && <span className="stock-label">Sin stock</span>}
      </div>
    </article>
  )
}

export default function Catalog() {
  const { categoryId } = useParams()
  const [reload, setReload] = useState(0)
  const { data, loading, error } = useProducts(categoryId, undefined, reload)
  const [sort, setSort] = useState('name')
  const products = [...data].sort((a, b) =>
    sort === 'price-low'
      ? a.price - b.price
      : sort === 'price-high'
        ? b.price - a.price
        : a.name.localeCompare(b.name),
  )
  return (
    <>
      {!categoryId && (
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">DEL ORIGEN A TU TAZA</p>
            <h1>
              Tu café.
              <br />
              Tu momento.
            </h1>
            <p>
              Cafés de especialidad y accesorios para transformar una pausa de
              todos los días en tu ritual favorito.
            </p>
            <a className="button" href="#catalogo">
              Encontrá tu próximo café
            </a>
            <span className="hero-note">
              Orígenes seleccionados · Tostado artesanal
            </span>
          </div>
          <div className="hero-art" aria-hidden="true">
            <img src="/products/ritual.svg" alt="" />
            <div className="hero-stamp">
              CADA TAZA
              <br />
              <strong>cuenta.</strong>
            </div>
          </div>
        </section>
      )}
      <section id="catalogo" className="catalog-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">HECHO PARA DISFRUTAR</p>
            <h1 className="section-title">
              {categoryId === 'cafes'
                ? 'Cafés de origen'
                : categoryId === 'accesorios'
                  ? 'Completá tu ritual'
                  : categoryId
                    ? 'Nuestra selección'
                    : 'Elegí tu próxima pausa'}
            </h1>
          </div>
          <p>
            Buenos cafés. Pequeños rituales.
            <br />
            Grandes momentos.
          </p>
        </div>
        <div className="catalog-toolbar">
          <nav className="category-tabs" aria-label="Categorías">
            <NavLink to="/" end>
              Todo
            </NavLink>
            <NavLink to="/categoria/cafes">Cafés</NavLink>
            <NavLink to="/categoria/accesorios">Accesorios</NavLink>
          </nav>
          <label className="sort-label">
            Ordenar
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              <option value="name">Nombre</option>
              <option value="price-low">Menor precio</option>
              <option value="price-high">Mayor precio</option>
            </select>
          </label>
        </div>
        {loading ? (
          <Loading text="Cargando nuestra selección…" />
        ) : error ? (
          <Notice title="No pudimos cargar los productos" error>
            <p>{error}</p>
            <button
              className="button"
              onClick={() => setReload((value) => value + 1)}
            >
              Reintentar
            </button>
          </Notice>
        ) : products.length ? (
          <>
            <p className="results-count">
              {products.length} productos para tu ritual
            </p>
            <div className="product-grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        ) : (
          <Notice title="Todavía no hay productos en esta selección">
            <p>Probá con otra categoría o volvé a visitar la tienda pronto.</p>
            <Link to="/" className="button">
              Ver todo el catálogo
            </Link>
          </Notice>
        )}
      </section>
      <section className="values-strip">
        <div>
          <h2>Origen con identidad</h2>
          <p>Cada café tiene una historia y un perfil para descubrir.</p>
        </div>
        <div>
          <h2>Tueste cuidado</h2>
          <p>Seleccionamos sabores para acompañar tu día.</p>
        </div>
        <div>
          <h2>Un ritual a tu medida</h2>
          <p>Elegí tu café, tu método y tu momento.</p>
        </div>
      </section>
    </>
  )
}
