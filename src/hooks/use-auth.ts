import { useContext } from "react"

import { AuthContext } from "@/context/auth-context"

// ✅ Recommended: Custom Hook (Best Practice)
export const useAuth = () => {
  const context = useContext(AuthContext)

  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }

  return context
}
