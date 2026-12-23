import { useState } from "react";
import { Alert, Button, Divider, Stack } from "@mui/material";
import { useTranslation } from "react-i18next";
import { getProviderStartUrl, type AuthProvider } from "../../services/authApi";

export default function AuthProviderButtons() {
  const { t } = useTranslation();
  const [providerUnavailable, setProviderUnavailable] = useState(false);

  const startProviderAuth = (provider: AuthProvider) => {
    const startUrl = getProviderStartUrl(provider);
    if (!startUrl) {
      setProviderUnavailable(true);
      return;
    }

    window.location.assign(startUrl);
  };

  return (
    <Stack spacing={2} sx={{ mt: 2.5 }}>
      <Divider>{t("auth.or", "or")}</Divider>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
        <Button fullWidth onClick={() => startProviderAuth("google")} variant="outlined">
          {t("auth.continueGoogle", "Continue with Google")}
        </Button>
        <Button fullWidth onClick={() => startProviderAuth("telegram")} variant="outlined">
          {t("auth.continueTelegram", "Continue with Telegram")}
        </Button>
      </Stack>
      {providerUnavailable && (
        <Alert role="status" severity="info">
          {t("auth.providersUnavailable", "Provider sign-in will work after the authentication API is configured.")}
        </Alert>
      )}
    </Stack>
  );
}
