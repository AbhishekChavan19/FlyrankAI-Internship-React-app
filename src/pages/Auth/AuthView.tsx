import { type FormEvent } from 'react'
import './AuthView.css'
import { useAuthViewModel } from './useAuthViewModel'

function AuthView() {
  const {
    email,
    password,
    mode,
    loading,
    error,
    setEmail,
    setPassword,
    handleSubmit,
    toggleMode,
  } = useAuthViewModel()

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void handleSubmit()
  }

  return (
    <section className="auth-view">
      <div className="auth-card">
        <h2>{mode === 'login' ? 'Login' : 'Create Account'}</h2>

        <form className="auth-form" onSubmit={onSubmit}>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email"
            aria-label="Email"
          />
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Password"
            aria-label="Password"
          />
          <button className="auth-submit-button" type="submit" disabled={loading}>
            {loading ? 'Loading...' : mode === 'login' ? 'Login' : 'Create Account'}
          </button>
        </form>

        {error ? <p className="auth-error">{error}</p> : null}

        <button className="auth-toggle-button" type="button" onClick={toggleMode}>
          {mode === 'login' ? 'Create Account' : 'Login'}
        </button>
      </div>
    </section>
  )
}

export default AuthView
