import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/use-auth"
import { IconLogout } from "@tabler/icons-react"

export default function Home() {
  const { user, logout, isLoading } = useAuth()

  console.log("user", user)
  const handleLogout = () => {
    logout()
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...
      </div>
    )
  }

  return (
    <div className="min-h-screen p-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Welcome, {user?.email}</h1>
            <p className="text-gray-600">Role: {user?.role}</p>
          </div>

          {/* Logout Button */}
          <Button
            onClick={handleLogout}
            variant="destructive"
            className="flex items-center gap-2"
          >
            <IconLogout className="h-4 w-4" />
            Logout
          </Button>
        </div>

        {/* Rest of your home page content */}
        <div className="rounded-xl border p-8 shadow">
          <h2 className="mb-4 text-xl font-semibold">Home Page Content</h2>
          <p>This is your protected home page.</p>
        </div>
      </div>
    </div>
  )
}
