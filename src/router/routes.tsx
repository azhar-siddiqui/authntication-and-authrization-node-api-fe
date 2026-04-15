import { createBrowserRouter, Navigate } from "react-router"

import Login from "@/feature/auth/login"
import Register from "@/feature/auth/register"
import VerifyOtp from "@/feature/auth/verify-otp"
import Home from "@/pages/home"
import { ProtectedRoute, PublicRoute } from "./protected.routes"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <ProtectedRoute />,
    children: [
      {
        index: true,
        element: <Home />,
      },
    ],
  },

  // Public Routes (now includes verify-otp)
  {
    element: <PublicRoute />,
    children: [
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/login/verify-otp/:email",
        element: <VerifyOtp />,
      },
    ],
  },

  // Catch all
  {
    path: "*",
    element: <Navigate to="/login" replace />,
  },
])
