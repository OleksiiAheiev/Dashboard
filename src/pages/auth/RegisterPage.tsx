import { useState, type FormEvent } from "react";
import { Alert, Button, Link as MuiLink, Stack, TextField } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link as RouterLink, useNavigate, useParams, useSearchParams } from "react-router-dom";
import AuthPanel from "./AuthPanel";
import AuthProviderButtons from "./AuthProviderButtons";
import { useRegisterMutation } from "../../services/authMutations";
import { authPath, type AuthLocale } from "../../routes/paths";

export default function RegisterPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { locale = "uk" } = useParams();
  const [searchParams] = useSearchParams();
  const theme = searchParams.get("theme") === "dark" ? "dark" : "light";
  const accountNotFound = searchParams.get("error") === "account_not_found";
  const mutation = useRegisterMutation();
  const [passwordMismatch, setPasswordMismatch] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const password = String(form.get("password") ?? "");
    const confirmPassword = String(form.get("confirmPassword") ?? "");

    if (password !== confirmPassword) {
      setPasswordMismatch(true);
      return;
    }

    setPasswordMismatch(false);
    mutation.mutate(
      {
        name: String(form.get("name") ?? "").trim(),
        email: String(form.get("email") ?? "").trim(),
        password,
      },
      {
        onSuccess: () =>
          navigate(authPath(locale as AuthLocale, "login", theme, { registered: "1" })),
      },
    );
  };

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
      <Stack component="form" onSubmit={handleSubmit} spacing={2.25}>
        <TextField
          autoComplete="name"
          autoFocus
          fullWidth
          label={t("auth.name", "Full name")}
          name="name"
          required
        />
        <TextField
          autoComplete="email"
          fullWidth
          label={t("auth.email", "Email address")}
          name="email"
          required
          type="email"
        />
        <TextField
          autoComplete="new-password"
          fullWidth
          label={t("auth.password", "Password")}
          name="password"
          required
          slotProps={{ htmlInput: { minLength: 8 } }}
          type="password"
        />
        <TextField
          autoComplete="new-password"
          error={passwordMismatch}
          fullWidth
          helperText={passwordMismatch ? t("auth.passwordMismatch", "Passwords do not match.") : undefined}
          label={t("auth.confirmPassword", "Confirm password")}
          name="confirmPassword"
          onChange={() => setPasswordMismatch(false)}
          required
          slotProps={{ htmlInput: { minLength: 8 } }}
          type="password"
        />
        {mutation.isError && (
          <Alert role="alert" severity="error">
            {t("auth.apiError", "Registration is unavailable. Check the API connection and try again.")}
          </Alert>
        )}
        <Button disabled={mutation.isPending} fullWidth size="large" type="submit" variant="contained">
          {mutation.isPending ? t("auth.registering", "Creating account…") : t("auth.register", "Create account")}
        </Button>
      </Stack>
      <AuthProviderButtons intent="register" />
    </AuthPanel>
  );
}
