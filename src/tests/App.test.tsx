// src/App.test.tsx
import App from "@/App"
import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

// Mock RouterProvider
vi.mock("react-router/dom", () => ({
  RouterProvider: () => <div>Router Loaded</div>,
}))

// Mock AuthProvider
vi.mock("./provider/auth-provider", () => ({
  AuthProvider: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}))

describe("App", () => {
  it("renders without crashing and mounts router", () => {
    render(<App />)

    expect(screen.getByText("Router Loaded")).toBeInTheDocument()
  })
})
