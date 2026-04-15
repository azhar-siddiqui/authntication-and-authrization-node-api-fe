// This is called API intercepter

import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios"

import { BASE_URL, END_POINTS } from "@/constants"

let isRefreshing = false
let failedQueue: any[] = []

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error)
    } else {
      prom.resolve(token)
    }
  })
  failedQueue = []
}

// Create Axios Instance
export const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  timeout: 10000,
})

// Request Interceptor
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => config,
  (error) => Promise.reject(error)
)

// Response Interceptor - Handle Refresh Token
api.interceptors.response.use(
  (response) => response,

  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean
    }

    // 🔥 FIXED: Skip refresh attempt for auth-related routes AND the profile check itself
    const isAuthRoute =
      originalRequest.url?.includes("/login") ||
      originalRequest.url?.includes("/refresh") ||
      originalRequest.url?.includes("/register") // ← added

    // Only attempt refresh on real protected routes that return 403
    if (
      error.response?.status === 403 &&
      !isAuthRoute &&
      !originalRequest._retry
    ) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject })
        }).then(() => api(originalRequest))
      }

      originalRequest._retry = true
      isRefreshing = true

      try {
        await axios.post(
          `${BASE_URL}${END_POINTS.getNewAccessToken}`,
          {},
          { withCredentials: true }
        )

        processQueue(null)
        return api(originalRequest)
      } catch (refreshError) {
        processQueue(refreshError)
        console.error("Refresh token failed")
        // 🔥 REMOVED: globalThis.location.href = "/login"
        // We let the error bubble up → ProtectedRoute will handle redirect
        return Promise.reject(refreshError)
      } finally {
        isRefreshing = false
      }
    }

    return Promise.reject(error)
  }
)

export default api
