"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface User {
  id: string
  name: string
  email: string
  createdAt: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>
  signup: (name: string, email: string, password: string) => Promise<{ success: boolean; message?: string }>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing user session on mount
    const savedUser = localStorage.getItem("rml_user")
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (error) {
        localStorage.removeItem("rml_user")
      }
    }
    setIsLoading(false)
  }, [])

  const signup = async (name: string, email: string, password: string) => {
    try {
      // Check if user already exists
      const existingUsers = JSON.parse(localStorage.getItem("rml_users") || "[]")
      const userExists = existingUsers.find((u: User) => u.email === email)

      if (userExists) {
        return { success: false, message: "An account with this email already exists. Please log in instead." }
      }

      // Create new user
      const newUser: User = {
        id: Date.now().toString(),
        name,
        email,
        createdAt: new Date().toISOString(),
      }

      // Save to users list
      const updatedUsers = [...existingUsers, newUser]
      localStorage.setItem("rml_users", JSON.stringify(updatedUsers))

      // Save user credentials (in real app, this would be hashed)
      const credentials = JSON.parse(localStorage.getItem("rml_credentials") || "{}")
      credentials[email] = password
      localStorage.setItem("rml_credentials", JSON.stringify(credentials))

      // Set current user
      setUser(newUser)
      localStorage.setItem("rml_user", JSON.stringify(newUser))

      return { success: true }
    } catch (error) {
      return { success: false, message: "An error occurred during signup. Please try again." }
    }
  }

  const login = async (email: string, password: string) => {
    try {
      // Check if user exists
      const existingUsers = JSON.parse(localStorage.getItem("rml_users") || "[]")
      const existingUser = existingUsers.find((u: User) => u.email === email)

      if (!existingUser) {
        return { success: false, message: "You don't have an account yet. Sign up to get started." }
      }

      // Check password
      const credentials = JSON.parse(localStorage.getItem("rml_credentials") || "{}")
      if (credentials[email] !== password) {
        return { success: false, message: "Invalid email or password. Please try again." }
      }

      // Set current user
      setUser(existingUser)
      localStorage.setItem("rml_user", JSON.stringify(existingUser))

      return { success: true }
    } catch (error) {
      return { success: false, message: "An error occurred during login. Please try again." }
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("rml_user")
  }

  return <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
