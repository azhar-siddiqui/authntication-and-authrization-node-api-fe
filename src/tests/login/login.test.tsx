import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

import Login from "@/feature/auth/login"

// 🔹 Mock navigate
const mockNavigate = vi.fn()
vi.mock("react-router", async () => {
  const actual = await vi.importActual<any>("react-router")
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    NavLink: ({ children }: any) => <div>{children}</div>,
  }
})

// 🔹 Mock toast
vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}))

// 🔹 Mock API
vi.mock("@/lib/api", () => ({
  default: {
    post: vi.fn(),
  },
}))

// 🔹 Mock React Query
vi.mock("@tanstack/react-query", async () => {
  const actual = await vi.importActual<any>("@tanstack/react-query")
  return {
    ...actual,
    useMutation: vi.fn(),
  }
})

import { useMutation } from "@tanstack/react-query"
import { toast } from "sonner"

function setupMutationSuccess() {
  ;(useMutation as any).mockReturnValue({
    mutate: (data: any) => {
      // simulate success
      const onSuccess = (useMutation as any).mock.calls[0][0].onSuccess
      onSuccess({ message: "Login successful" }, data)
    },
    isPending: false,
  })
}

function setupMutationError() {
  ;(useMutation as any).mockReturnValue({
    mutate: () => {
      const onError = (useMutation as any).mock.calls[0][0].onError
      onError({ message: "Login failed" })
    },
    isPending: false,
  })
}

describe("Login Page", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("renders login form", () => {
    setupMutationSuccess()

    render(<Login />)

    expect(screen.getByText("Login")).toBeInTheDocument()
    expect(screen.getByLabelText("Email")).toBeInTheDocument()
    expect(screen.getByLabelText("Password")).toBeInTheDocument()
  })

  it("toggles password visibility", () => {
    setupMutationSuccess()

    render(<Login />)

    const passwordInput = screen.getByLabelText("Password")

    expect(passwordInput).toHaveAttribute("type", "password")

    const toggleBtn = screen.getByRole("button", { name: /remove email/i })
    fireEvent.click(toggleBtn)

    expect(passwordInput).toHaveAttribute("type", "text")
  })

  it("submits form successfully", async () => {
    setupMutationSuccess()

    render(<Login />)

    fireEvent.click(screen.getByText("Submit"))

    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith("Login successful")
      expect(mockNavigate).toHaveBeenCalled()
    })
  })

  it("handles login error", async () => {
    setupMutationError()

    render(<Login />)

    fireEvent.click(screen.getByText("Submit"))

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalled()
    })
  })

  it("resets form on reset button click", () => {
    setupMutationSuccess()

    render(<Login />)

    const emailInput = screen.getByLabelText("Email") as HTMLInputElement

    fireEvent.change(emailInput, {
      target: { value: "test@test.com" },
    })

    expect(emailInput.value).toBe("test@test.com")

    fireEvent.click(screen.getByText("Reset"))

    expect(emailInput.value).toBe("donotbreaktheglass@gmail.com")
  })
})
