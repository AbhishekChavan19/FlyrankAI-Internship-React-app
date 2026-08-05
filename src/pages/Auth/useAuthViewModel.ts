import { useState } from 'react'
import { login, register } from './AuthModel'
import type { AuthViewModel } from '../../types/auth'

export function useAuthViewModel(): AuthViewModel {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit() {
    setLoading(true)
    setError(null)

    try {
      if (mode === 'login') {
        await login(email, password)
      } else {
        await register(email, password)
      }

      setPassword('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected authentication error occurred.')
    } finally {
      setLoading(false)
    }
  }

  function toggleMode() {
    setMode((currentMode) => (currentMode === 'login' ? 'register' : 'login'))
    setError(null)
    setPassword('')
  }

  return {
    email,
    password,
    mode,
    loading,
    error,
    setEmail,
    setPassword,
    handleSubmit,
    toggleMode,
  }
}
