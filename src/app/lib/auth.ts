import { z } from "zod";

// ── Shared auth form schemas ──────────────────────────────────────────────────
// Single source of truth for client-side validation on every auth screen.
// Each screen pairs its schema with React Hook Form via @hookform/resolvers.
// ─────────────────────────────────────────────────────────────────────────────

export const loginSchema = z.object({
  username: z.string().trim().min(1, "Username is required."),
  password: z.string().min(1, "Password is required."),
});

export const signupSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "Please enter your first name."),
  lastName: z
    .string()
    .trim()
    .min(2, "Please enter your last name."),
  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Enter a valid email address."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .regex(/[0-9]/, "Password must contain at least one number."),
});

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Enter a valid email address."),
});

export const verifyEmailSchema = z.object({
  code: z
    .string()
    .length(6, "Enter the full 6-digit code.")
    .regex(/^[0-9]+$/, "The code can only contain numbers."),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type SignupValues = z.infer<typeof signupSchema>;
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
export type VerifyEmailValues = z.infer<typeof verifyEmailSchema>;
