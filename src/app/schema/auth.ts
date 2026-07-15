// Auth contracts (Tasks 2 & 3: Sign-Up / Log-In).
//
// This module owns the canonical list of roles. The client-side *validation*
// schemas (zod) live in lib/auth.ts and re-export from here, so there is one
// source of truth for roles across forms, onboarding, and API payloads.

/** Every role a user can hold. Source of truth — lib/auth.ts re-exports this. */
export const SIGNUP_ROLE_IDS = ["Student", "Teacher", "Parent", "Admin", "Creator"] as const;
export type SignupRoleId = (typeof SIGNUP_ROLE_IDS)[number];

/** The authenticated user the API returns after login / signup. */
export interface AuthUser {
  _id: string;
  role: string;
  name: {
    first: string;
    last: string;
  };
  email: {
    value: string;
    verified: boolean;
  };
  isOnHold: boolean;
  curriculaEnrolled: number;
  curriculaCreated: number;
  totalLearningTime: number;
  createdAt: string;
  updatedAt: string;
}

/** POST /auth/login body. */
export interface LoginRequest {
  email: string;
  password: string;
}

/** POST /auth/signup body. */
export interface SignupRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: SignupRoleId;
}

/** Standard auth success payload from the API. */
export interface AuthResponse {
  message: string;
  data: {
    user: AuthUser;
    token: string;
  };
}
