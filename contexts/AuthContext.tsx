"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface User {
  username: string
  token: string
}

interface AuthContextType {
  user: User | null
  login: (username: string, password: string) => Promise<boolean>
  logout: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Check if user is logged in on mount
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('admin_token')
      const username = localStorage.getItem('admin_username')
      
      if (token && username) {
        setUser({ username, token })
        // Also set cookies if they don't exist
        if (!document.cookie.includes('admin_token=')) {
          document.cookie = `admin_token=${token}; path=/; max-age=86400`
          document.cookie = `admin_username=${username}; path=/; max-age=86400`
        }
      }
    }
    setLoading(false)
  }, [])

  const login = async (username: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch('https://api.pro-axmedov.uz/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      })

      const data = await response.json()

      if (response.ok && data.token && data.username) {
        const userData = { username: data.username, token: data.token }
        setUser(userData)
        if (typeof window !== 'undefined') {
          localStorage.setItem('admin_token', data.token)
          localStorage.setItem('admin_username', data.username)
          // Also set cookies for middleware
          document.cookie = `admin_token=${data.token}; path=/; max-age=86400` // 24 hours
          document.cookie = `admin_username=${data.username}; path=/; max-age=86400` // 24 hours
        }
        return true
      }
      return false
    } catch (error) {
      console.error('Login error:', error)
      return false
    }
  }

  const logout = () => {
    setUser(null)
    if (typeof window !== 'undefined') {
      localStorage.removeItem('admin_token')
      localStorage.removeItem('admin_username')
      // Also clear cookies
      document.cookie = 'admin_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'
      document.cookie = 'admin_username=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'
    }
  }

  const value = {
    user,
    login,
    logout,
    loading: loading || !mounted,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
