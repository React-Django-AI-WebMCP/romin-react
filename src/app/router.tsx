import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { TimeTrackerPage } from '@/pages/TimeTracker';
import { ROUTES } from '@/constants';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <div className="p-6 text-t10_body_2">Dashboard</div> },
      { path: ROUTES.time.slice(1), element: <TimeTrackerPage /> },
      { path: 'projects', element: <div className="p-6 text-t10_body_2">Projects</div> },
      { path: 'reports', element: <div className="p-6 text-t10_body_2">Reports</div> },
      { path: 'settings', element: <div className="p-6 text-t10_body_2">Settings</div> },
      { path: 'notifications', element: <div className="p-6 text-t10_body_2">Notifications</div> },
    ],
  },
]);

export const AppRouter = () => <RouterProvider router={router} />;
