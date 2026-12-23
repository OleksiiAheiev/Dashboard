import { api, API_BASE_URL } from "../api/axiosInstance";

export type AuthProvider = "google";
export type AuthUser = {
  id: string;
  displayName: string;
  email: string | null;
  emailVerified: boolean;
  workspaceId: string;
  workspaceRole: string;
  sessionId: string;
};
export type AuthResponse = { user: AuthUser };
export type ProviderAvailability = { google: boolean };

export function getProviderStartUrl(intent: "login" | "register"): string {
  return `${API_BASE_URL}/auth/google?intent=${intent}`;
}

export async function getCurrentUser(): Promise<AuthResponse> {
  const { data } = await api.get<AuthResponse>("/auth/session/current");
  return data;
}

export async function logout(): Promise<void> {
  await api.post("/auth/logout");
}

export async function getProviderAvailability(): Promise<ProviderAvailability> {
  const { data } = await api.get<ProviderAvailability>("/auth/providers");
  return data;
}
