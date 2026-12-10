import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  runTransaction,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from './firebase'

export const money = (value) =>
  new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(value)
export function friendlyError(error) {
  const messages = {
    'auth/invalid-credential': 'El email o la contraseña no son correctos.',
    'auth/email-already-in-use':
      'Ya existe una cuenta con ese email. Iniciá sesión.',
    'auth/invalid-email': 'Ingresá un email válido.',
    'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
    'auth/network-request-failed':
      'No pudimos conectarnos. Revisá tu conexión.',
    'auth/too-many-requests': 'Hubo demasiados intentos. Esperá unos minutos.',
    'auth/operation-not-allowed':
      'El acceso con email todavía no está habilitado.',
    'permission-denied':
      'No se pudo completar la operación. Revisá la configuración de acceso de la tienda.',
    unavailable: 'El servicio no está disponible. Volvé a intentarlo.',
  }
  return (
    messages[error?.code] ||
    (error?.code === 'store/validation'
      ? error.message
      : 'No pudimos completar la operación. Volvé a intentarlo.')
  )
}
export async function getProducts(category) {
  const products = collection(db, 'products')
  const snapshot = await getDocs(
    category ? query(products, where('category', '==', category)) : products,
  )
  return snapshot.docs.map((item) => ({ ...item.data(), id: item.id }))
}
export async function getProduct(id) {
  const snapshot = await getDoc(doc(db, 'products', id))
  return snapshot.exists() ? { ...snapshot.data(), id: snapshot.id } : null
}
const validation = (message) =>
  Object.assign(new Error(message), { code: 'store/validation' })
export async function createOrder(user, buyer, cart) {
  if (!user || !cart.length || cart.length > 8)
    throw validation('Tu carrito debe tener entre 1 y 8 productos diferentes.')
  const orderRef = doc(collection(db, 'orders'))
  await runTransaction(db, async (transaction) => {
    const snapshots = await Promise.all(
      cart.map((item) => transaction.get(doc(db, 'products', item.id))),
    )
    const items = snapshots.map((snapshot, index) => {
      const selected = cart[index]
      if (!snapshot.exists())
        throw validation(
          'Uno de los productos ya no está disponible. Revisá tu carrito.',
        )
      const product = snapshot.data()
      if (
        !Number.isInteger(selected.quantity) ||
        selected.quantity < 1 ||
        selected.quantity > product.stock
      )
        throw validation(
          `No hay stock suficiente de ${product.name}. Revisá tu carrito.`,
        )
      if (selected.price !== product.price)
        throw validation(
          `Cambió el precio de ${product.name}. Quitalo del carrito y agregalo nuevamente.`,
        )
      return {
        id: snapshot.id,
        name: product.name,
        price: product.price,
        quantity: selected.quantity,
      }
    })
    transaction.set(orderRef, {
      userId: user.uid,
      email: user.email,
      buyer,
      items,
      total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      createdAt: serverTimestamp(),
    })
  })
  return orderRef.id
}
