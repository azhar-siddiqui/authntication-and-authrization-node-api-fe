import { useMemo, type ReactNode } from "react"

import api from "@/lib/api"

import { END_POINTS } from "@/constants"
import { AuthContext } from "@/context/auth-context"
import { useQuery, useQueryClient } from "@tanstack/react-query"

interface AuthProviderProps {
  children: ReactNode
}

async function fetchUserProfile() {
  const response = await api.get(END_POINTS.userProfile, {
    withCredentials: true,
  })
  return response.data.user
}

export function AuthProvider({ children }: Readonly<AuthProviderProps>) {
  const queryClient = useQueryClient()

  const {
    data: user,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["userProfile"],
    queryFn: fetchUserProfile,
    staleTime: 15 * 60 * 1000,
    retry: false, // Important: Don't retry on 403
    refetchOnWindowFocus: false,
    enabled: true,
  })

  const value = useMemo(
    () => ({
      user: user ?? null,
      isAuthenticated: !!user && !isError,
      isLoading,
      isError,
      error,
      refetch,
      logout: () => {
        // Optional: Call logout API
        api
          .post(END_POINTS.logout, {}, { withCredentials: true })
          .finally(() => {
            queryClient.clear()
            globalThis.location.href = "/login"
          })
      },
    }),
    [user, isError, isLoading, error, refetch, queryClient]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
