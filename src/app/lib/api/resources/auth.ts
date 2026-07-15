import { apiSend } from "../client";
import { ENDPOINTS } from "../../../schema/endpoints";
import type { SignupRequest, AuthResponse } from "../../../schema/auth";

export async function signupUser(body: SignupRequest): Promise<AuthResponse> {
  return apiSend<AuthResponse>(ENDPOINTS.auth.signup, "POST", {
    "name.first": body.firstName,
    "name.last": body.lastName,
    email: body.email,
    role: body.role.toLowerCase(),
    password: body.password,
  });
}

export async function loginUser(body: { email: string; password: string }): Promise<AuthResponse> {
  return apiSend<AuthResponse>(ENDPOINTS.auth.login, "POST", body);
}
