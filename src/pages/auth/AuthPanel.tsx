import { LockOutlined } from "@mui/icons-material";
import { Box, Paper, Stack, Typography } from "@mui/material";
import type { PropsWithChildren, ReactNode } from "react";

type AuthPanelProps = PropsWithChildren<{
  title: string;
  subtitle: string;
  footer: ReactNode;
}>;

export default function AuthPanel({ title, subtitle, footer, children }: AuthPanelProps) {
  return (
    <Paper
      elevation={0}
      sx={(theme) => ({
        border: `1px solid ${theme.palette.divider}`,
        borderRadius: 4,
        justifySelf: "center",
        maxWidth: 460,
        p: { xs: 3, sm: 5 },
        width: "100%",
      })}
    >
      <Stack alignItems="center" spacing={1.25} sx={{ mb: 3.5 }}>
        <Box
          sx={(theme) => ({
            alignItems: "center",
            bgcolor: theme.palette.primary.main,
            borderRadius: 3,
            color: theme.palette.primary.contrastText,
            display: "flex",
            height: 48,
            justifyContent: "center",
            width: 48,
          })}
        >
          <LockOutlined aria-hidden="true" />
        </Box>
        <Typography color="text.secondary" variant="body2">
          AI Software Factory
        </Typography>
        <Typography component="h1" fontWeight={600} textAlign="center" variant="h4">
          {title}
        </Typography>
        <Typography color="text.secondary" textAlign="center">
          {subtitle}
        </Typography>
      </Stack>
      {children}
      <Box sx={{ borderTop: 1, borderColor: "divider", mt: 3, pt: 2.5, textAlign: "center" }}>
        {footer}
      </Box>
    </Paper>
  );
}
