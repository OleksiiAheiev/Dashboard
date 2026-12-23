
import { PrivateLayout } from '@layout/PrivateLayout';
import { PAGE_PATH } from './paths';
import { Suspense } from 'react';
import DashboardPage from '@pages/dashboard/DashboardPage';

const MainRoutes = {
  element: <PrivateLayout />,
  children: [
    {
      path: PAGE_PATH.dashboard,
      element: (
        <Suspense fallback={<div>Loading...</div>}>
          <DashboardPage />
        </Suspense>
      )
    }
  ]
}

export default MainRoutes;
