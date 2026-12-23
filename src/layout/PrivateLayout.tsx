import { CircularProgress, Stack } from "@mui/material";
import { Navigate, Outlet } from "react-router-dom";
import { useCurrentUserQuery } from "../services/authQueries";
import { authPath } from "../routes/paths";

export const PrivateLayout = () => {
  const currentUser = useCurrentUserQuery();
  if (currentUser.isPending) {
    return <Stack alignItems="center" justifyContent="center" minHeight="100vh"><CircularProgress /></Stack>;
  }
  if (currentUser.isError) return <Navigate to={authPath("uk", "login", "light")} replace />;
  return <Outlet />;
};
