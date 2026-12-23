import { useEffect } from "react";
import { DarkMode, LightMode } from "@mui/icons-material";
import {
  Box,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Tooltip,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { Navigate, Outlet, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Locale } from "@utils/enums/common.enums";
import { useThemeContext } from "@utils/providers/ThemeProvider/ThemeProvider.context";
import { ThemeMode } from "@utils/providers/ThemeProvider/ThemeProvider.types";
import { authPath, type AuthLocale, type AuthPage } from "../routes/paths";

const isAuthLocale = (value: string | undefined): value is AuthLocale =>
  value === Locale.EN || value === Locale.UK;

export default function AuthLayout() {
  const { locale: localeParam } = useParams();
  const locale = isAuthLocale(localeParam) ? localeParam : null;
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { t, i18n } = useTranslation();
  const { mode, setThemeMode } = useThemeContext();
  const themeParam = searchParams.get("theme");
  const theme = themeParam === ThemeMode.DARK ? ThemeMode.DARK : ThemeMode.LIGHT;
  const page: AuthPage = location.pathname.endsWith("/register") ? "register" : "login";

  useEffect(() => {
    if (locale && i18n.resolvedLanguage !== locale) {
      void i18n.changeLanguage(locale);
    }
  }, [i18n, locale]);

  useEffect(() => {
    if (themeParam !== ThemeMode.LIGHT && themeParam !== ThemeMode.DARK) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.set("theme", themeParam === null ? mode : ThemeMode.LIGHT);
      setSearchParams(nextParams, { replace: true });
      return;
    }

    if (mode !== themeParam) {
      setThemeMode(themeParam);
    }
  }, [mode, searchParams, setSearchParams, setThemeMode, themeParam]);

  if (!locale) {
    return <Navigate to={authPath(Locale.UK, "login", ThemeMode.LIGHT)} replace />;
  }

  const changeLocale = (nextLocale: AuthLocale) => {
    navigate(authPath(nextLocale, page, theme));
  };

  const toggleTheme = () => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("theme", theme === ThemeMode.DARK ? ThemeMode.LIGHT : ThemeMode.DARK);
    setSearchParams(nextParams);
  };

  return (
    <Box
      component="main"
      sx={(muiTheme) => ({
        alignItems: "center",
        background: `radial-gradient(ellipse at top, ${muiTheme.palette.action.hover}33, transparent 55%), ${muiTheme.palette.background.default}`,
        display: "grid",
        minHeight: "100vh",
        p: { xs: 2, sm: 4 },
        pt: { xs: 8, sm: 4 },
        position: "relative",
      })}
    >
      <Stack
        alignItems="center"
        direction="row"
        spacing={1}
        sx={{ position: "absolute", right: { xs: 16, sm: 24 }, top: { xs: 16, sm: 24 } }}
      >
        <FormControl size="small" sx={{ minWidth: 112 }}>
          <InputLabel id="auth-language-label">
            {t("auth.language", "Language")}
          </InputLabel>
          <Select
            labelId="auth-language-label"
            label={t("auth.language", "Language")}
            onChange={(event) => changeLocale(event.target.value as AuthLocale)}
            value={locale}
          >
            <MenuItem value={Locale.UK}>Українська</MenuItem>
            <MenuItem value={Locale.EN}>English</MenuItem>
          </Select>
        </FormControl>
        <Tooltip title={t("auth.switchTheme", "Switch theme")}>
          <IconButton
            aria-label={t("auth.switchTheme", "Switch theme")}
            onClick={toggleTheme}
            size="large"
          >
            {theme === ThemeMode.DARK ? <LightMode /> : <DarkMode />}
          </IconButton>
        </Tooltip>
      </Stack>
      <Outlet />
    </Box>
  );
}
