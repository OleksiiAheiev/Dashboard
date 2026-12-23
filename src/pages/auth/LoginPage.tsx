import { useState, type FormEvent } from "react";
import {
  Alert,
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Link as MuiLink,
  Stack,
  TextField,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { Link as RouterLink, useNavigate, useParams, useSearchParams } from "react-router-dom";
import AuthPanel from "./AuthPanel";
import AuthProviderButtons from "./AuthProviderButtons";
import { useLoginMutation } from "../../services/authMutations";
import { authPath, PAGE_PATH, type AuthLocale } from "../../routes/paths";

export default function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { locale = "uk" } = useParams();
  const [searchParams] = useSearchParams();
  const theme = searchParams.get("theme") === "dark" ? "dark" : "light";
  const mutation = useLoginMutation();
  const [showPassword, setShowPassword] = useState(false);
  const isRegistered = searchParams.get("registered") === "1";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    mutation.mutate(
      {
        email: String(form.get("email") ?? "").trim(),
        password: String(form.get("password") ?? ""),
        rememberMe: form.get("rememberMe") === "on",
      },
      { onSuccess: () => navigate(PAGE_PATH.dashboard) },
    );
  };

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
      <Stack component="form" onSubmit={handleSubmit} spacing={2.25}>
        {isRegistered && (
          <Alert severity="success">{t("auth.registered", "Account created. You can sign in now.")}</Alert>
        )}
        <TextField
          autoComplete="email"
          autoFocus
          fullWidth
          label={t("auth.email", "Email address")}
          name="email"
          required
          type="email"
        />
        <TextField
          autoComplete="current-password"
          fullWidth
          label={t("auth.password", "Password")}
          name="password"
          required
          type={showPassword ? "text" : "password"}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label={t(
                      showPassword ? "auth.hidePassword" : "auth.showPassword",
                      showPassword ? "Hide password" : "Show password",
                    )}
                    edge="end"
                    onClick={() => setShowPassword((visible) => !visible)}
                    onMouseDown={(event) => event.preventDefault()}
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
        <FormControlLabel
          control={<Checkbox name="rememberMe" color="primary" />}
          label={t("auth.rememberMe", "Remember me")}
          sx={{ alignSelf: "flex-start", color: "text.secondary", ml: 0 }}
        />
        {mutation.isError && (
          <Alert role="alert" severity="error">
            {t("auth.apiError", "Sign-in is unavailable. Check the API connection and try again.")}
          </Alert>
        )}
        <Button disabled={mutation.isPending} fullWidth size="large" type="submit" variant="contained">
          {mutation.isPending ? t("auth.submitting", "Signing in…") : t("auth.signIn", "Sign in")}
        </Button>
      </Stack>
      <AuthProviderButtons />
    </AuthPanel>
  );
}
