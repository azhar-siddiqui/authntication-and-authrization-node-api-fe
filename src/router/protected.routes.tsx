import { Navigate, Outlet } from "react-router"

import { useAuth } from "@/hooks/use-auth"

export function ProtectedRoute() {
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth()

  // Show loading while checking auth
  if (isAuthLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="mt-4 text-sm text-muted-foreground">
            Checking authentication...
          </p>
        </div>
      </div>
    )
  }

  // If not authenticated → redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  // Authenticated → render child routes
  return <Outlet />
}

export function PublicRoute() {
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth()

  if (isAuthLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="mt-4 text-sm text-muted-foreground">
            Checking authentication...
          </p>
        </div>
      </div>
    )
  }

  // If already authenticated → redirect to home
  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  // Not authenticated → allow access to login/register
  return <Outlet />
}
