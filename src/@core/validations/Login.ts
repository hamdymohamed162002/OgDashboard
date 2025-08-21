import { z } from 'zod'

export const loginValidationSchema = z.object({
  // username: z.string().min(1, "Username is required").max(50, "Username shouldn't exceed 50 characters"),
  Username: z.string().min(1, 'Phone is required').max(20, "Phone shouldn't exceed 20 characters"),

  Password: z.string().min(1, 'Password is required').max(50, "Password shouldn't exceed 50 characters")
})

export type LoginFormType = z.infer<typeof loginValidationSchema>
