import { useMutation } from "@tanstack/react-query"

import { Button, buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { loginUserFormSchema } from "@/validation/auth"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { Controller, useForm } from "react-hook-form"
import type z from "zod"

import Counter from "@/components/counter"
import { END_POINTS } from "@/constants"
import api from "@/lib/api"
import { cn } from "@/lib/utils"
import { IconEye } from "@tabler/icons-react"
import { NavLink, useNavigate } from "react-router"
import { toast } from "sonner"
import AuthLayout from "./layout"

async function loginUser(data: z.infer<typeof loginUserFormSchema>) {
  const response = await api.post(END_POINTS.loginUser, data)
  return response.data
}

export default function Login() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)

  const form = useForm<z.infer<typeof loginUserFormSchema>>({
    resolver: zodResolver(loginUserFormSchema),
    defaultValues: {
      email: "donotbreaktheglass@gmail.com",
      password: "123456",
    },
  })

  const { mutate, isPending } = useMutation({
    mutationFn: loginUser,
    onSuccess: (response, variables) => {
      console.log("✅ Login API Success:", response)

      toast.success(response.message)

      // Navigate to OTP page with email in URL
      const email = variables.email
      navigate(`/login/verify-otp/${encodeURIComponent(email)}`)

      form.reset()
    },
    onError: (error: any) => {
      console.error("❌ Login failed:", error)
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Something went wrong. Please try again."
      )
    },
  })

  async function onSubmit(data: z.infer<typeof loginUserFormSchema>) {
    mutate(data)
  }

  return (
    <AuthLayout>
      <div className="flex flex-col gap-y-4">
        <Card className="w-full sm:max-w-md">
          <CardHeader>
            <CardTitle>Login </CardTitle>
            <CardDescription>Help us to Identify you.</CardDescription>
            <CardAction>
              <NavLink
                to="/register"
                className={cn(buttonVariants({ variant: "link" }))}
              >
                Sign Up
              </NavLink>
            </CardAction>
          </CardHeader>
          <CardContent>
            <form id="form-login" onSubmit={form.handleSubmit(onSubmit)}>
              <FieldGroup>
                <Controller
                  name="email"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="form-login-email">Email</FieldLabel>
                      <Input
                        {...field}
                        id="form-login-email"
                        aria-invalid={fieldState.invalid}
                        placeholder="Jhondoe@example.com"
                        autoComplete="off"
                        autoFocus
                        disabled={isPending}
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="password"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="form-login-password">
                        Password
                      </FieldLabel>
                      <InputGroup>
                        <InputGroupInput
                          {...field}
                          id="form-login-password"
                          placeholder="*****"
                          aria-invalid={fieldState.invalid}
                          type={showPassword ? "text" : "password"}
                          disabled={isPending}
                        />
                        <InputGroupAddon align="inline-end">
                          <InputGroupButton
                            type="button"
                            variant="ghost"
                            size="icon-xs"
                            onClick={() => {
                              setShowPassword(!showPassword)
                            }}
                            aria-label={`Remove email`}
                          >
                            <IconEye />
                          </InputGroupButton>
                        </InputGroupAddon>
                      </InputGroup>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </FieldGroup>
            </form>
          </CardContent>
          <CardFooter>
            <Field orientation="horizontal">
              <Button
                type="button"
                variant="outline"
                onClick={() => form.reset()}
                disabled={isPending}
              >
                Reset
              </Button>
              <Button type="submit" form="form-login" disabled={isPending}>
                Submit
              </Button>
            </Field>
          </CardFooter>
        </Card>
        <Counter />
      </div>
    </AuthLayout>
  )
}
