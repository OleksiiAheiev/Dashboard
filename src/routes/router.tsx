import { createBrowserRouter, RouterProvider, Navigate } from 'react-router';
import { authPath, PAGE_PATH } from './paths';
import { ErrorBoundary } from '../ErrorBoundary';
import LoginRoutes from './LoginRoutes';
import MainRoutes from './MainRoutes';
import { AppLayout } from '@layout/AppLayout';


const InitialRoute = () => {
  return <Navigate to={authPath("uk", "login", "light")} replace />;
};

const router = createBrowserRouter([
  {
    path: PAGE_PATH.main,
    element: <AppLayout />,
    errorElement: <ErrorBoundary />,
    children: [
      { index: true, element: <InitialRoute /> },
      MainRoutes, LoginRoutes,
      { path: "*", element: <Navigate to={authPath("uk", "login", "light")} replace /> }
    ]
  }
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
