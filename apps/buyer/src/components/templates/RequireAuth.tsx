import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useSession } from '@/hooks/useAuth'
import type { FromLocationState } from '@/types/auth'

/** Нэвтрээгүй бол `/login` руу шилжүүлж, очих гэж байсан хаягийг дамжуулна. */
export function RequireAuth() {
  const session = useSession()
  const { pathname, search } = useLocation()

  if (!session) {
    const state: FromLocationState = { from: `${pathname}${search}` }
    return <Navigate to="/login" replace state={state} />
  }
  return <Outlet />
}
