import { createBrowserRouter, Navigate } from "react-router"

import Login from "@/feature/auth/login"
import Register from "@/feature/auth/register"
import VerifyOtp from "@/feature/auth/verify-otp"
import EmailConfirmation from "@/pages/email-confirmation"
import Home from "@/pages/home"
import VerifyUser from "@/pages/verify-user"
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
        path: "/register",
        element: <Register />,
      },
      {
        path: "/register/email-sent-confirmation/:email",
        element: <EmailConfirmation />,
      },
      {
        path: "/register/verify/:token",
        element: <VerifyUser />,
      },

      {
        path: "/login",
        element: <Login />,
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
