import { startTransition, useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { verifyLoginUserOTPFormSchema } from "@/validation/auth"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import type z from "zod"

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { END_POINTS } from "@/constants"
import api from "@/lib/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { RefreshCwIcon } from "lucide-react"
import { useNavigate, useParams } from "react-router"
import { toast } from "sonner"
import AuthLayout from "./layout"

async function veifyLoginUserOTP(
  data: z.infer<typeof verifyLoginUserOTPFormSchema>
) {
  const response = await api.post(END_POINTS.verifyLoginUser, data)
  return response.data
}

export default function VerifyOtp() {
  const { email } = useParams()
  const navigate = useNavigate() // ← added
  const queryClient = useQueryClient() // ← added

  const [countdown, setCountdown] = useState(60)
  const [canResend, setCanResend] = useState(false)

  const form = useForm<z.infer<typeof verifyLoginUserOTPFormSchema>>({
    resolver: zodResolver(verifyLoginUserOTPFormSchema),
    defaultValues: {
      otp: "",
    },
  })

  const { mutate, isPending } = useMutation({
    mutationFn: veifyLoginUserOTP,
    onSuccess: (response) => {
      console.log("✅ Verify Login API Success:", response)
      toast.success(response.message)
      form.reset()

      // Refresh auth state + go to home
      queryClient.invalidateQueries({ queryKey: ["userProfile"] })
      navigate("/", { replace: true })
    },
    onError: (error: any) => {
      console.error("❌ Verify Login failed:", error)
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Something went wrong. Please try again."
      )
    },
  })

  async function onSubmit(data: z.infer<typeof verifyLoginUserOTPFormSchema>) {
    const payload = {
      email,
      otp: data.otp,
    }
    mutate(payload)
  }

  const handleResend = () => {
    setCountdown(60)
    setCanResend(false)
    form.reset()
    toast.info("Verification code resent")
  }

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown((prev) => prev - 1)
      }, 1000)
      return () => clearTimeout(timer)
    } else {
      startTransition(() => {
        setCanResend(true)
      })
    }
  }, [countdown])

  return (
    <AuthLayout>
      <Card className="w-full sm:max-w-md">
        <CardHeader>
          <CardTitle>Verify your login</CardTitle>
          <CardDescription>
            Enter the verification code we sent to your email address:{" "}
            <span className="font-medium">{email}</span>.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form id="form-verify-demo" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="otp"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <div className="flex items-center justify-between">
                      <FieldLabel htmlFor="form-otp-verification">
                        Verification code
                      </FieldLabel>
                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        onClick={handleResend}
                        disabled={!canResend || isPending}
                      >
                        <RefreshCwIcon className="mr-1 h-3 w-3" />
                        {canResend ? "Resend Code" : `${countdown}s`}
                      </Button>
                    </div>
                    <InputOTP
                      maxLength={6}
                      id="form-otp-verification"
                      containerClassName="flex items-center justify-evenly"
                      {...field}
                      aria-invalid={fieldState.invalid}
                      disabled={isPending}
                      autoFocus
                    >
                      <InputOTPGroup className="*:data-[slot=input-otp-slot]:h-12 *:data-[slot=input-otp-slot]:w-11 *:data-[slot=input-otp-slot]:text-xl">
                        <InputOTPSlot
                          index={0}
                          className="border first:rounded-lg"
                        />
                        <InputOTPSeparator className="mx-0.5" />
                        <InputOTPSlot index={1} className="rounded-lg border" />
                        <InputOTPSeparator className="mx-0.5" />
                        <InputOTPSlot index={2} className="rounded-lg border" />
                        <InputOTPSeparator className="mx-0.5" />
                        <InputOTPSlot index={3} className="rounded-lg border" />
                        <InputOTPSeparator className="mx-0.5" />
                        <InputOTPSlot index={4} className="rounded-lg border" />
                        <InputOTPSeparator className="mx-0.5" />
                        <InputOTPSlot
                          index={5}
                          className="border last:rounded-lg"
                        />
                      </InputOTPGroup>
                    </InputOTP>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                    <FieldDescription>
                      I no longer have access to this email address.
                    </FieldDescription>
                  </Field>
                )}
              />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter>
          <Field>
            <Button
              type="submit"
              className="w-full"
              size="lg"
              form="form-verify-demo"
              disabled={isPending}
            >
              Verify
            </Button>
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              Having trouble signing in?{" "}
              <p className="underline underline-offset-4 transition-colors hover:text-primary">
                Contact support
              </p>
            </div>
          </Field>
        </CardFooter>
      </Card>
    </AuthLayout>
  )
}
