import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import api from '../api/axios'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    const access = localStorage.getItem('accessToken')
    const refresh = localStorage.getItem('refreshToken')
    const username = localStorage.getItem('username')

    if (access && refresh) {
      setIsAuthenticated(true)
      setUser(username || null)
    }
    setLoading(false)
  }, [])

  const login = async ({ username, password }) => {
    setLoading(true)
    setError(null)

    try {
      const response = await api.post('auth/login/', { username, password })
      const { access, refresh } = response.data

      localStorage.setItem('accessToken', access)
      localStorage.setItem('refreshToken', refresh)
      localStorage.setItem('username', username)

      setUser(username)
      setIsAuthenticated(true)
      setLoading(false)
      return true
    } catch (err) {
      setError(
        err.response?.data?.detail || 'Unable to login. Check your credentials and try again.'
      )
      setIsAuthenticated(false)
      setLoading(false)
      return false
    }
  }

  const logout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('username')
    setIsAuthenticated(false)
    setUser(null)
  }

  const value = useMemo(
    () => ({
      loading,
      isAuthenticated,
      user,
      error,
      login,
      logout,
      setError,
    }),
    [loading, isAuthenticated, user, error]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
