import { createBrowserRouter } from 'react-router-dom'
import HomePage from '@/pages/HomePage'
import ProductsPage from '@/pages/ProductsPage'

export const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  { path: '/products', element: <ProductsPage /> },
])
