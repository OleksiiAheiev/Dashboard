import { Alert, Button, Divider, Stack } from "@mui/material";
import { useTranslation } from "react-i18next";
import { getProviderStartUrl } from "../../services/authApi";
import { useProviderAvailabilityQuery } from "../../services/authQueries";

export default function AuthProviderButtons({ intent = "login" }: { intent?: "login" | "register" }) {
  const { t } = useTranslation();
  const providers = useProviderAvailabilityQuery();

  return (
    <Stack spacing={2} sx={{ mt: 2.5 }}>
      <Divider>{t("auth.or", "or")}</Divider>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
        <Button
          disabled={providers.isPending || !providers.data?.google}
          fullWidth
          onClick={() => window.location.assign(getProviderStartUrl(intent))}
          variant="outlined"
        >
          {t("auth.continueGoogle", "Continue with Google")}
        </Button>
      </Stack>
      {(providers.isError || (providers.isSuccess && !providers.data.google)) && (
        <Alert role="status" severity="info">
          {t("auth.providersUnavailable", "Provider sign-in will work after the authentication API is configured.")}
        </Alert>
      )}
    </Stack>
  );
}
