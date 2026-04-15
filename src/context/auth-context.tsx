import { createContext } from "react"

export interface User {
  _id: string
  email: string
  role: string
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  isError: boolean
  error: any
  refetch: () => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)
