import { z } from 'zod'

export const loginValidationSchema = z.object({
  // username: z.string().min(1, "Username is required").max(50, "Username shouldn't exceed 50 characters"),
  phone: z.string().min(1, 'Phone is required').max(50, "Phone shouldn't exceed 50 characters"),
  phoneExt: z.string().min(1, 'Phone Extension is required').max(50, "Phone Extension shouldn't exceed 50 characters"),
  password: z.string().min(1, 'Password is required').max(50, "Password shouldn't exceed 50 characters")
})

export type LoginFormType = z.infer<typeof loginValidationSchema>
