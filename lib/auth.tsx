'use client'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface User {
  id: string
  name: string
  email: string
  createdAt: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: false,
  login: async () => ({ success: false }),
  register: async () => ({ success: false }),
  logout: () => {},
})

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('user')
    if (saved) setUser(JSON.parse(saved))
  }, [])

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 800)) // Simulate network
    if (!email || !password) {
      setLoading(false)
      return { success: false, error: 'Please fill in all fields' }
    }
    // Demo: accept any login, create mock user
    const mockUser: User = {
      id: 'user_' + Date.now(),
      name: email.split('@')[0],
      email,
      createdAt: new Date().toISOString(),
    }
    localStorage.setItem('user', JSON.stringify(mockUser))
    setUser(mockUser)
    setLoading(false)
    return { success: true }
  }

  const register = async (name: string, email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    if (!name || !email || !password) {
      setLoading(false)
      return { success: false, error: 'Please fill in all fields' }
    }
    if (password.length < 6) {
      setLoading(false)
      return { success: false, error: 'Password must be at least 6 characters' }
    }
    const newUser: User = {
      id: 'user_' + Date.now(),
      name,
      email,
      createdAt: new Date().toISOString(),
    }
    localStorage.setItem('user', JSON.stringify(newUser))
    setUser(newUser)
    setLoading(false)
    return { success: true }
  }

  const logout = () => {
    localStorage.removeItem('user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
