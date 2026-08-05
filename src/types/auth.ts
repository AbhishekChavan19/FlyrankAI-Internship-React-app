import type { ReactNode } from 'react'
import type { User } from 'firebase/auth'

export interface AuthContextValue {
  user: User | null
  authLoading: boolean
  logout: () => Promise<void>
}

export interface AuthProviderProps {
  children: ReactNode
}

export interface AuthViewModel {
  email: string
  password: string
  mode: 'login' | 'register'
  loading: boolean
  error: string | null
  setEmail: (email: string) => void
  setPassword: (password: string) => void
  handleSubmit: () => Promise<void>
  toggleMode: () => void
}
