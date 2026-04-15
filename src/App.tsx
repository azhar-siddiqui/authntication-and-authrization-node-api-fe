import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

import { RouterProvider } from "react-router/dom"
import { AuthProvider } from "./provider/auth-provider"
import { router } from "./router/routes"

const queryClient = new QueryClient()

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </QueryClientProvider>
  )
}

export default App
