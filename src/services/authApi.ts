import { api, API_BASE_URL } from "../api/axiosInstance";

export type LoginRequest = {
  email: string;
  password: string;
  rememberMe: boolean;
};

export type RegisterRequest = {
  name: string;
  email: string;
  password: string;
};

export type AuthProvider = "google";
export type AuthUser = { id: string; email: string | null; name: string; email_verified: boolean };
export type AuthResponse = { user: AuthUser };
export type ProviderAvailability = { google: boolean };

export function getProviderStartUrl(intent: "login" | "register"): string {
  return `${API_BASE_URL}/auth/google?intent=${intent}`;
}

export async function login(request: LoginRequest): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>("/auth/login", {
    email: request.email,
    password: request.password,
    remember_me: request.rememberMe,
  });
  return data;
}

export async function register(request: RegisterRequest): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>("/auth/register", request);
  return data;
}

export async function getCurrentUser(): Promise<AuthResponse> {
  const { data } = await api.get<AuthResponse>("/auth/me");
  return data;
}

export async function logout(): Promise<void> {
  await api.post("/auth/logout");
}

export async function getProviderAvailability(): Promise<ProviderAvailability> {
  const { data } = await api.get<ProviderAvailability>("/auth/providers");
  return data;
}
