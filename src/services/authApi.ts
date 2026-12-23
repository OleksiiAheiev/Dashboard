import axios from "axios";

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

export type AuthProvider = "google" | "telegram";

const apiBaseUrl = import.meta.env.VITE_API_URL;
const authApi = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

const requireApiUrl = () => {
  if (!apiBaseUrl) {
    throw new Error("The authentication API is not configured.");
  }
};

export function getProviderStartUrl(provider: AuthProvider): string | null {
  if (!apiBaseUrl) {
    return null;
  }

  return `${apiBaseUrl.replace(/\/+$/, "")}/auth/${provider}/start`;
}

export async function login(request: LoginRequest): Promise<void> {
  requireApiUrl();
  await authApi.post("/auth/login", request);
}

export async function register(request: RegisterRequest): Promise<void> {
  requireApiUrl();
  await authApi.post("/auth/register", request);
}
