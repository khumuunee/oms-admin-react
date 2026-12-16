import { Outlet } from 'react-router-dom'
import { Toaster } from '@/components/organisms/Toaster'

/** Бүх хуудасны дээрх нийтлэг давхарга (toast г.м.). */
export function RootLayout() {
  return (
    <>
      <Outlet />
      <Toaster />
    </>
  )
}
