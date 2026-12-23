import { Alert, Link as MuiLink, Stack } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link as RouterLink, useParams, useSearchParams } from "react-router-dom";
import AuthPanel from "./AuthPanel";
import AuthProviderButtons from "./AuthProviderButtons";
import { authPath, type AuthLocale } from "../../routes/paths";

export default function RegisterPage() {
  const { t } = useTranslation();
  const { locale = "uk" } = useParams();
  const [searchParams] = useSearchParams();
  const theme = searchParams.get("theme") === "dark" ? "dark" : "light";
  const accountNotFound = searchParams.get("error") === "account_not_found";

  return (
    <AuthPanel
      footer={
        <Stack alignItems="center" direction="row" justifyContent="center" spacing={0.75}>
          <span>{t("auth.hasAccount", "Already have an account?")}</span>
          <MuiLink
            component={RouterLink}
            to={authPath(locale as AuthLocale, "login", theme)}
            underline="hover"
          >
            {t("auth.signIn", "Sign in")}
          </MuiLink>
        </Stack>
      }
      subtitle={t("auth.registerSubtitle", "Create an account to get started.")}
      title={t("auth.registerTitle", "Create account")}
    >
      {accountNotFound && (
        <Alert severity="info">
          {t(
            "auth.googleAccountNotFound",
            "No account is linked to this Google account yet. Continue with Google below to create one.",
          )}
        </Alert>
      )}
      <AuthProviderButtons intent="register" />
    </AuthPanel>
  );
}
