import { z } from "zod"

export const ALLOWED_DOMAINS = [
  "gmail.com",
  "outlook.com",
  "yahoo.com",
  "hotmail.com",
]

const emailSchema = z
  .email("Invalid email format")
  .toLowerCase()
  .refine(
    (email) => {
      const domain = email.split("@")[1]
      return ALLOWED_DOMAINS.includes(domain)
    },
    {
      message: `Only common providers are allowed (${ALLOWED_DOMAINS.join(", ")})`,
    }
  )

const passwordSchema = z
  .string("Password is required")
  .min(6, "Password must be at least 6 characters")

export const registerUserFormSchema = z.object({
  name: z
    .string("Name is required")
    .min(2, "Name must be at least 2 characters")
    .trim(),

  email: emailSchema,

  password: passwordSchema,

  //   role: z.enum(["user", "admin", "moderator"], {
  //     error_Map: () => ({ message: "Role must be user, admin, or moderator" }),
  //   }),
})

export const loginUserFormSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
})

export const verifyLoginUserOTPFormSchema = z.object({
  // email: emailSchema,
  otp: z
    .string("OTP is required")
    .min(6, "OTP must be at least 6 characters")
    .max(6, "OTP must be at least 6 characters")
    .trim(),
})
