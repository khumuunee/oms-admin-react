import { Outlet } from 'react-router-dom'
import { Toaster } from '@oms/ui/organisms/Toaster'

/** Бүх хуудасны дээрх нийтлэг давхарга (toast г.м.). */
export function RootLayout() {
  return (
    <>
      <Outlet />
      <Toaster />
    </>
  )
}
