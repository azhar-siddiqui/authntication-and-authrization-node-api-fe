import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import AuthLayout from "@/feature/auth/layout"
import { IconMail } from "@tabler/icons-react"
import { useParams } from "react-router"

export default function EmailConfirmation() {
  const { email } = useParams()
  return (
    <AuthLayout>
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="mx-auto flex h-12 w-12 animate-ping items-center justify-center rounded-full bg-primary/10 transition duration-300 ease-out">
            <IconMail className="h-6 w-6 text-primary" />
          </div>
          <CardTitle className="mt-2 text-2xl">Check your email</CardTitle>
          <CardDescription>
            We've sent a magic link to{" "}
            <span className="font-medium text-foreground">{email}</span> .
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-2">
          <Button variant="outline" className="w-full">
            Open Email App
          </Button>
        </CardContent>
        <CardFooter className="justify-center text-sm text-muted-foreground">
          Didn't receive it?{" "}
          <Button variant="link" className="p-1">
            Resend
          </Button>
        </CardFooter>
      </Card>
    </AuthLayout>
  )
}
