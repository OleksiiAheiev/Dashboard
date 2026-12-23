import { Link as MuiLink, Stack } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link as RouterLink, useParams, useSearchParams } from "react-router-dom";
import AuthPanel from "./AuthPanel";
import AuthProviderButtons from "./AuthProviderButtons";
import { authPath, type AuthLocale } from "../../routes/paths";

export default function LoginPage() {
  const { t } = useTranslation();
  const { locale = "uk" } = useParams();
  const [searchParams] = useSearchParams();
  const theme = searchParams.get("theme") === "dark" ? "dark" : "light";

  return (
    <AuthPanel
      footer={
        <Stack alignItems="center" direction="row" justifyContent="center" spacing={0.75}>
          <span>{t("auth.noAccount", "Don't have an account?")}</span>
          <MuiLink
            component={RouterLink}
            to={authPath(locale as AuthLocale, "register", theme)}
            underline="hover"
          >
            {t("auth.register", "Create account")}
          </MuiLink>
        </Stack>
      }
      subtitle={t("auth.loginSubtitle", "Sign in to continue to your workspace.")}
      title={t("auth.loginTitle", "Welcome back")}
    >
      <AuthProviderButtons />
    </AuthPanel>
  );
}
