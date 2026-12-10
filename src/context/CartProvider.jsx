import { useEffect, useState } from 'react'
import { CartContext } from './contexts'
function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('cafe-santi-cart') || '[]')
    return Array.isArray(saved)
      ? saved
          .filter(
            (item) =>
              typeof item.id === 'string' &&
              typeof item.name === 'string' &&
              Number.isFinite(item.price) &&
              item.price >= 0 &&
              Number.isInteger(item.quantity) &&
              item.quantity > 0 &&
              Number.isInteger(item.stock) &&
              item.quantity <= item.stock,
          )
          .slice(0, 8)
      : []
  } catch {
    return []
  }
}
export default function CartProvider({ children }) {
  const [cart, setCart] = useState(readCart)
  useEffect(() => {
    try {
      localStorage.setItem('cafe-santi-cart', JSON.stringify(cart))
    } catch {
      /* Puede continuar sin persistencia local. */
    }
  }, [cart])
  function add(product, quantity) {
    const existing = cart.find((item) => item.id === product.id)
    if (!existing && cart.length >= 8)
      return 'Podés comprar hasta 8 productos diferentes por orden.'
    if (
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      (existing?.quantity || 0) + quantity > product.stock
    )
      return 'La cantidad supera el stock disponible.'
    setCart((current) => {
      const found = current.find((item) => item.id === product.id)
      if (found)
        return current.map((item) =>
          item.id === product.id
            ? {
                ...product,
                quantity: Math.min(item.quantity + quantity, product.stock),
              }
            : item,
        )
      return current.length < 8
        ? [...current, { ...product, quantity }]
        : current
    })
    return ''
  }
  const remove = (id) =>
    setCart((current) => current.filter((item) => item.id !== id))
  const clear = () => setCart([])
  const units = cart.reduce((sum, item) => sum + item.quantity, 0)
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  return (
    <CartContext.Provider value={{ cart, add, remove, clear, units, total }}>
      {children}
    </CartContext.Provider>
  )
}
