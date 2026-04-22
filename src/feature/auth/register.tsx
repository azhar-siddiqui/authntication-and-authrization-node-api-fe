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
import { registerUserFormSchema } from "@/validation/auth"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { Controller, useForm } from "react-hook-form"
import type z from "zod"

import { END_POINTS } from "@/constants"
import api from "@/lib/api"
import { cn } from "@/lib/utils"
import { IconEye } from "@tabler/icons-react"
import { useMutation } from "@tanstack/react-query"
import { NavLink, useNavigate } from "react-router"
import { toast } from "sonner"
import AuthLayout from "./layout"

async function registerUser(data: z.infer<typeof registerUserFormSchema>) {
  const response = await api.post(END_POINTS.registerUser, data)
  return response.data
}

export default function Register() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)

  const form = useForm<z.infer<typeof registerUserFormSchema>>({
    resolver: zodResolver(registerUserFormSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  })

  const { mutate, isPending } = useMutation({
    mutationFn: registerUser,
    onSuccess: (response, variables) => {
      console.log("✅ Register API Success:", response)
      toast.success(response.message)
      form.reset()
      const email = variables.email
      navigate(`/register/email-sent-confirmation/${encodeURIComponent(email)}`)
    },
    onError: (error: any) => {
      console.error("❌ Registration failed:", error)
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Something went wrong. Please try again."
      )
    },
  })

  async function onSubmit(data: z.infer<typeof registerUserFormSchema>) {
    try {
      mutate(data)
    } catch (error) {
      console.error("❌ Failed to send bug report", error)
      // show error message to user
    }
  }

  return (
    <AuthLayout>
      <Card className="w-full sm:max-w-md">
        <CardHeader>
          <CardTitle>Login </CardTitle>
          <CardDescription>Help us to Identify you.</CardDescription>
          <CardAction>
            <NavLink
              to="/login"
              className={cn(buttonVariants({ variant: "link" }))}
            >
              Login
            </NavLink>
          </CardAction>
        </CardHeader>
        <CardContent>
          <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="name"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-demo-name">
                      Full Name
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-demo-name"
                      aria-invalid={fieldState.invalid}
                      placeholder="Jhon Doe"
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
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-demo-email">Email</FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-demo-email"
                      aria-invalid={fieldState.invalid}
                      placeholder="Jhondoe@example.com"
                      autoComplete="off"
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
                    <FieldLabel htmlFor="form-rhf-demo-password">
                      Password
                    </FieldLabel>
                    <InputGroup>
                      <InputGroupInput
                        {...field}
                        id="form-rhf-demo-password"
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
                          aria-label="Remove email"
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
            <Button type="submit" form="form-rhf-demo" disabled={isPending}>
              Submit
            </Button>
          </Field>
        </CardFooter>
      </Card>
    </AuthLayout>
  )
}
