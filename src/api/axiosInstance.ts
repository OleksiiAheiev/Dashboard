import axios from "axios";
export const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:3001").replace(/\/+$/, "");

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  if (typeof document !== "undefined" && !["get", "head", "options"].includes(config.method ?? "get")) {
    const csrfCookie = document.cookie
      .split("; ")
      .find((cookie) => cookie.startsWith("dashboard_csrf="))
      ?.split("=")
      .slice(1)
      .join("=");
    if (csrfCookie) config.headers.set("X-CSRF-Token", decodeURIComponent(csrfCookie));
  }
  return config;
});

export { api };
