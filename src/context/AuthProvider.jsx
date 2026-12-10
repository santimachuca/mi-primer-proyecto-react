import { useEffect, useState } from 'react'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from '../services/firebase'
import { AuthContext } from './contexts'
export default function AuthProvider({ children }) {
  const [session, setSession] = useState({
    user: null,
    loading: Boolean(auth),
    error: '',
  })
  useEffect(() => {
    if (!auth) return
    return onAuthStateChanged(
      auth,
      (user) => setSession({ user, loading: false, error: '' }),
      () =>
        setSession({
          user: null,
          loading: false,
          error: 'No pudimos verificar tu sesión. Recargá la página.',
        }),
    )
  }, [])
  return (
    <AuthContext.Provider value={{ ...session, logout: () => signOut(auth) }}>
      {children}
    </AuthContext.Provider>
  )
}
