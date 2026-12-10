import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth'
import { auth } from '../services/firebase'
import { friendlyError } from '../services/store'
export default function AccountForm({ register = false, from = '/' }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  async function submit(event) {
    event.preventDefault()
    if (busy) return
    const form = new FormData(event.currentTarget)
    if (register && form.get('password') !== form.get('confirm')) {
      setError('Las contraseñas no coinciden.')
      return
    }
    setBusy(true)
    setError('')
    try {
      const action = register
        ? createUserWithEmailAndPassword
        : signInWithEmailAndPassword
      await action(
        auth,
        String(form.get('email')).trim(),
        String(form.get('password')),
      )
    } catch (err) {
      setError(friendlyError(err))
    } finally {
      setBusy(false)
    }
  }
  return (
    <form className="form-stack" onSubmit={submit}>
      <label>
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          placeholder="vos@ejemplo.com"
        />
      </label>
      <label>
        Contraseña
        <input
          name="password"
          type="password"
          autoComplete={register ? 'new-password' : 'current-password'}
          required
          minLength={6}
          maxLength={128}
          placeholder="Al menos 6 caracteres"
        />
      </label>
      {register && (
        <label>
          Repetí la contraseña
          <input
            name="confirm"
            type="password"
            autoComplete="new-password"
            required
            minLength={6}
            maxLength={128}
          />
        </label>
      )}
      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}
      <button className="button" disabled={busy}>
        {busy ? 'Procesando…' : register ? 'Crear mi cuenta' : 'Iniciar sesión'}
      </button>
      <p>
        {register ? '¿Ya tenés cuenta?' : '¿Es tu primera visita?'}{' '}
        <Link to={register ? '/ingresar' : '/registro'} state={{ from }}>
          {register ? 'Iniciá sesión' : 'Creá tu cuenta'}
        </Link>
      </p>
    </form>
  )
}
