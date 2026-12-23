import { PublicLayout } from "@layout/PublicLayout";
import AuthLayout from "@layout/AuthLayout";
import LoginPage from "@pages/auth/LoginPage";
import RegisterPage from "@pages/auth/RegisterPage";
import { PAGE_PATH } from "./paths";

const LoginRoutes = {
  path: ":locale/auth",
  element: <PublicLayout />,
  children: [
    {
      element: <AuthLayout />,
      children: [
        {
          path: PAGE_PATH.login,
          element: <LoginPage />,
        },
        {
          path: PAGE_PATH.register,
          element: <RegisterPage />,
        },
      ],
    },
  ],
};

export default LoginRoutes;
