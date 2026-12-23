export const PAGE_PATH = {
  main: "/",
  dashboard: "/dashboard",
  login: "login",
  register: "register",
};

export type AuthPage = "login" | "register";
export type AuthLocale = "en" | "uk";
export type ThemeQuery = "light" | "dark";

export const authPath = (
  locale: AuthLocale,
  page: AuthPage,
  theme: ThemeQuery,
  extraParams: Record<string, string> = {},
) => {
  const query = new URLSearchParams({ theme, ...extraParams });
  return `/${locale}/auth/${page}?${query.toString()}`;
};
