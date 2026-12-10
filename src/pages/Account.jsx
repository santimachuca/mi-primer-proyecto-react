import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/contexts'
import { Loading, Notice } from '../components/UI'
import AccountForm from '../components/AccountForm'
export default function Account({ register = false }) {
  const { user, loading, error } = useAuth()
  const location = useLocation()
  const from = location.state?.from === '/checkout' ? '/checkout' : '/'
  if (loading) return <Loading text="Verificando tu sesión…" />
  if (error)
    return (
      <Notice title="No pudimos verificar tu sesión" error>
        <p>{error}</p>
      </Notice>
    )
  if (user) return <Navigate to={from} replace />
  return (
    <section className="account-layout page-section">
      <div className="account-intro">
        <p className="eyebrow">BIENVENIDO A TU RITUAL</p>
        <h1>
          {register
            ? 'Siempre hay lugar para un café más.'
            : 'Qué bueno verte de nuevo.'}
        </h1>
        <p>
          {from === '/checkout'
            ? 'Ingresá para continuar tu compra. Tu selección te está esperando en el carrito.'
            : 'Tu cuenta, tus cafés y un momento para disfrutar.'}
        </p>
        <img src="/products/coffee.svg" alt="" />
      </div>
      <div className="form-card">
        <h2>{register ? 'Crear una cuenta' : 'Ingresar a mi cuenta'}</h2>
        <AccountForm
          key={register ? 'register' : 'login'}
          register={register}
          from={from}
        />
      </div>
    </section>
  )
}
