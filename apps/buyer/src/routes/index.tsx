import { createBrowserRouter, Navigate } from 'react-router-dom'
import { RequireAuth } from '@/components/templates/RequireAuth'
import { RootLayout } from '@/components/templates/RootLayout'
import { HELP_CONTENT, PRIVACY_CONTENT, TERMS_CONTENT } from '@/lib/infoContent'
import { orderListPath } from '@/lib/navigation'
import ChangePinPage from '@/pages/ChangePinPage'
import InfoPage from '@/pages/InfoPage'
import LoginPage from '@/pages/LoginPage'
import NotFound from '@/pages/NotFound'
import OrderCreatePage from '@/pages/OrderCreatePage'
import OrderDetailPage from '@/pages/OrderDetailPage'
import OrdersPage from '@/pages/OrdersPage'
import PaymentsPage from '@/pages/PaymentsPage'
import ProfilePage from '@/pages/ProfilePage'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <NotFound />,
    children: [
      { path: '/login', element: <LoginPage /> },
      {
        element: <RequireAuth />,
        children: [
          { path: '/', element: <Navigate to={orderListPath} replace /> },
          { path: '/orders', element: <OrdersPage /> },
          { path: '/orders/new', element: <OrderCreatePage /> },
          { path: '/orders/:id', element: <OrderDetailPage /> },
          { path: '/payments', element: <PaymentsPage /> },
          { path: '/profile', element: <ProfilePage /> },
          { path: '/profile/pin', element: <ChangePinPage /> },
          { path: '/privacy', element: <InfoPage content={PRIVACY_CONTENT} /> },
          { path: '/terms', element: <InfoPage content={TERMS_CONTENT} /> },
          { path: '/help', element: <InfoPage content={HELP_CONTENT} /> },
        ],
      },
      { path: '*', element: <NotFound /> },
    ],
  },
])
