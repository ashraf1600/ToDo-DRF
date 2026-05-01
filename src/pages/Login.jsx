import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Login() {
  const { login, isAuthenticated, loading, error } = useAuth()
  const [form, setForm] = useState({ username: '', password: '' })
  const [submitError, setSubmitError] = useState(null)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitError(null)

    const success = await login(form)
    if (!success) {
      setSubmitError('Invalid credentials. Please try again.')
    }
  }

  if (isAuthenticated) {
    return <Navigate to="/todos" replace />
  }

  return (
    <div className="page-shell">
      <div className="card auth-card">
        <h1>Todo App</h1>
        <p>Login with your username and password to manage your todos.</p>
        <form onSubmit={handleSubmit} className="form-grid">
          <label>
            Username
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Enter username"
              required
              autoComplete="username"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter password"
              required
              autoComplete="current-password"
            />
          </label>
          <button type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Login'}
          </button>
          {(error || submitError) && (
            <p className="error-message">{error || submitError}</p>
          )}
        </form>
      </div>
    </div>
  )
}

export default Login
