import { createBrowserRouter, Outlet } from 'react-router-dom'
import HomePage from '@/pages/HomePage'
import NotFound from '@/pages/NotFound'
import ProductsPage from '@/pages/ProductsPage'

export const router = createBrowserRouter([
  {
    element: <Outlet />,
    errorElement: <NotFound />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/products', element: <ProductsPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
