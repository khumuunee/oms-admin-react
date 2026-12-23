import { createBrowserRouter } from 'react-router-dom'
import { RequireAuth } from '@/components/templates/RequireAuth'
import { RootLayout } from '@/components/templates/RootLayout'
import { HELP_CONTENT, PRIVACY_CONTENT, TERMS_CONTENT } from '@/lib/infoContent'
import ChangePinPage from '@/pages/ChangePinPage'
import CustomerCreatePage from '@/pages/CustomerCreatePage'
import CustomerEditPage from '@/pages/CustomerEditPage'
import CustomersPage from '@/pages/CustomersPage'
import HomePage from '@/pages/HomePage'
import InfoPage from '@/pages/InfoPage'
import LoginPage from '@/pages/LoginPage'
import NotFound from '@/pages/NotFound'
import OrderCreatePage from '@/pages/OrderCreatePage'
import OrderEditPage from '@/pages/OrderEditPage'
import OrderReportPage from '@/pages/OrderReportPage'
import OrdersPage from '@/pages/OrdersPage'
import PaymentDetailPage from '@/pages/PaymentDetailPage'
import PaymentsPage from '@/pages/PaymentsPage'
import ProductCreatePage from '@/pages/ProductCreatePage'
import ProductEditPage from '@/pages/ProductEditPage'
import ProductsPage from '@/pages/ProductsPage'
import ProfilePage from '@/pages/ProfilePage'
import ShipmentCreatePage from '@/pages/ShipmentCreatePage'
import ShipmentDeliveryPage from '@/pages/ShipmentDeliveryPage'
import ShipmentEditPage from '@/pages/ShipmentEditPage'
import ShipmentsPage from '@/pages/ShipmentsPage'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <NotFound />,
    children: [
      { path: '/login', element: <LoginPage /> },
      {
        element: <RequireAuth />,
        children: [
          { path: '/', element: <HomePage /> },
          { path: '/orders', element: <OrdersPage /> },
          { path: '/orders/new', element: <OrderCreatePage /> },
          { path: '/orders/report', element: <OrderReportPage /> },
          { path: '/orders/:id', element: <OrderEditPage /> },
          { path: '/products', element: <ProductsPage /> },
          { path: '/products/new', element: <ProductCreatePage /> },
          { path: '/products/:id', element: <ProductEditPage /> },
          { path: '/shipments', element: <ShipmentsPage /> },
          { path: '/shipments/new', element: <ShipmentCreatePage /> },
          { path: '/shipments/:id', element: <ShipmentEditPage /> },
          { path: '/shipments/:id/orders', element: <ShipmentDeliveryPage /> },
          { path: '/payments', element: <PaymentsPage /> },
          { path: '/payments/:id', element: <PaymentDetailPage /> },
          { path: '/customers', element: <CustomersPage /> },
          { path: '/customers/new', element: <CustomerCreatePage /> },
          { path: '/customers/:id', element: <CustomerEditPage /> },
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
