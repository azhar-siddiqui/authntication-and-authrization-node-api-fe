import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { END_POINTS } from "@/constants"
import AuthLayout from "@/feature/auth/layout"
import api from "@/lib/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { CheckCircle2 } from "lucide-react"
import { useEffect } from "react"
import { Link, useParams } from "react-router"
import { toast } from "sonner"

async function verifyEmail(token: string) {
  const { data } = await api.post(`${END_POINTS.verifyRegisterUser}/${token}`)
  return data
}

export default function VerifyUser() {
  const { token } = useParams()
  const queryClient = useQueryClient()

  const { mutate, isPending, isSuccess } = useMutation({
    mutationFn: verifyEmail,
    onSuccess: (data) => {
      console.log("Verification successful:", data)
      toast.success(data.message || "Email verified successfully!")
      queryClient.invalidateQueries({ queryKey: ["profile"] })
    },
    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message || "Verification failed or link expired."
      )
    },
  })

  useEffect(() => {
    if (token) {
      mutate(token)
    }
  }, [token, mutate])

  return (
    <AuthLayout>
      <Card className="w-full max-w-sm text-center">
        <CardHeader>
          <div className="flex justify-center pb-4">
            <div className="rounded-full bg-green-100 p-3 dark:bg-green-900/20">
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold">
            {isSuccess ? "Email Verified" : "Verification Failed"}
          </CardTitle>
          <CardDescription>
            {isSuccess
              ? "Your email has been successfully verified."
              : "The verification link is invalid or has expired."}
          </CardDescription>
        </CardHeader>

        <CardContent>
          <p className="text-sm text-muted-foreground">
            {isSuccess
              ? "You can now login and access all features."
              : "Please request a new verification link."}
          </p>
        </CardContent>

        <CardFooter className="flex flex-col gap-2">
          <Link to="/login" className="w-full">
            <Button className="w-full" disabled={isPending}>
              {isSuccess ? "Go to Login" : "Try Login"}
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </AuthLayout>
  )
}
