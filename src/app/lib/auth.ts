import { z } from "zod";
import { SIGNUP_ROLE_IDS, type SignupRoleId } from "../schema/auth";

// ── Shared auth form schemas ──────────────────────────────────────────────────
// Single source of truth for client-side *validation* on every auth screen.
// Each screen pairs its schema with React Hook Form via @hookform/resolvers.
//
// Roles live in schema/auth.ts (shared with API payloads). Re-exported here so
// existing `import { SIGNUP_ROLE_IDS } from "lib/auth"` call sites keep working.
// ─────────────────────────────────────────────────────────────────────────────

export { SIGNUP_ROLE_IDS };
export type { SignupRoleId };

// ── DEMO MODE ─────────────────────────────────────────────────────────────────
// Single shared credential pair for client demos until real auth lands (M8).
// Remove this block + the Login.tsx check + the role picker on Login once
// the auth endpoints are wired.
export const DEMO_CREDENTIALS = {
  email: "personalearn3@gmail.com",
  password: "word3pass",
} as const;
// ─────────────────────────────────────────────────────────────────────────────

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Enter a valid email address."),
  password: z.string().min(1, "Password is required."),
  role: z.enum(SIGNUP_ROLE_IDS, {
    errorMap: () => ({ message: "Pick which dashboard to open." }),
  }),
});

export const signupSchema = z.object({
  role: z.enum(SIGNUP_ROLE_IDS, {
    errorMap: () => ({ message: "Please choose a role to continue." }),
  }),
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
