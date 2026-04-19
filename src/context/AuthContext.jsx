import { createContext, useState, useEffect } from 'react'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedToken = localStorage.getItem('lexa_token')
    const storedUser = localStorage.getItem('lexa_user')
    if (storedToken) {
      setToken(storedToken)
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser))
        } catch {
          // Invalid stored user data
        }
      }
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    // Demo mode — backend has no auth endpoint yet
    // Simulates successful JWT auth flow
    // Replace with: const res = await api.post('/auth/login', { email, password })
    const demoToken = 'lexa_demo_' + btoa(email + ':' + Date.now())
    const demoUser = {
      name: 'Alexander Vance',
      email: email,
      role: 'Security Architect',
      avatar: null,
    }

    localStorage.setItem('lexa_token', demoToken)
    localStorage.setItem('lexa_user', JSON.stringify(demoUser))
    setToken(demoToken)
    setUser(demoUser)

    return { success: true }
  }

  const logout = () => {
    localStorage.removeItem('lexa_token')
    localStorage.removeItem('lexa_user')
    setToken(null)
    setUser(null)
  }

  const isAuthenticated = !!token

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
