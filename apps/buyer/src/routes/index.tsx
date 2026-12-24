import { createBrowserRouter, Navigate } from 'react-router-dom'
import { RequireAuth } from '@/components/templates/RequireAuth'
import { RootLayout } from '@/components/templates/RootLayout'
import { HELP_CONTENT, PRIVACY_CONTENT, TERMS_CONTENT } from '@/lib/infoContent'
import { accessRequestPath, loginPath, orderListPath, registerPath } from '@/lib/navigation'
import AccessRequestPage from '@/pages/AccessRequestPage'
import ChangePinPage from '@/pages/ChangePinPage'
import InfoPage from '@/pages/InfoPage'
import LoginPage from '@/pages/LoginPage'
import NotFound from '@/pages/NotFound'
import OrderCreatePage from '@/pages/OrderCreatePage'
import OrderDetailPage from '@/pages/OrderDetailPage'
import OrdersPage from '@/pages/OrdersPage'
import PaymentCreatePage from '@/pages/PaymentCreatePage'
import PaymentDetailPage from '@/pages/PaymentDetailPage'
import PaymentsPage from '@/pages/PaymentsPage'
import ProfilePage from '@/pages/ProfilePage'
import RegisterPage from '@/pages/RegisterPage'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <NotFound />,
    children: [
      { path: loginPath, element: <LoginPage /> },
      { path: registerPath, element: <RegisterPage /> },
      { path: accessRequestPath, element: <AccessRequestPage /> },
      {
        element: <RequireAuth />,
        children: [
          { path: '/', element: <Navigate to={orderListPath} replace /> },
          { path: '/orders', element: <OrdersPage /> },
          { path: '/orders/new', element: <OrderCreatePage /> },
          { path: '/orders/:id', element: <OrderDetailPage /> },
          { path: '/payments', element: <PaymentsPage /> },
          { path: '/payments/new', element: <PaymentCreatePage /> },
          { path: '/payments/:id', element: <PaymentDetailPage /> },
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
