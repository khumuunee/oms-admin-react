import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from '@/components/templates/RootLayout'
import HomePage from '@/pages/HomePage'
import NotFound from '@/pages/NotFound'
import OrderCreatePage from '@/pages/OrderCreatePage'
import OrderEditPage from '@/pages/OrderEditPage'
import OrdersPage from '@/pages/OrdersPage'
import ProductCreatePage from '@/pages/ProductCreatePage'
import ProductEditPage from '@/pages/ProductEditPage'
import ProductsPage from '@/pages/ProductsPage'
import ShipmentCreatePage from '@/pages/ShipmentCreatePage'
import ShipmentDeliveryPage from '@/pages/ShipmentDeliveryPage'
import ShipmentEditPage from '@/pages/ShipmentEditPage'
import ShipmentsPage from '@/pages/ShipmentsPage'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <NotFound />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/orders', element: <OrdersPage /> },
      { path: '/orders/new', element: <OrderCreatePage /> },
      { path: '/orders/:id', element: <OrderEditPage /> },
      { path: '/products', element: <ProductsPage /> },
      { path: '/products/new', element: <ProductCreatePage /> },
      { path: '/products/:id', element: <ProductEditPage /> },
      { path: '/shipments', element: <ShipmentsPage /> },
      { path: '/shipments/new', element: <ShipmentCreatePage /> },
      { path: '/shipments/:id', element: <ShipmentEditPage /> },
      { path: '/shipments/:id/orders', element: <ShipmentDeliveryPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
