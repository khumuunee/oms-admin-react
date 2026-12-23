import { Navigate, Outlet } from 'react-router-dom'
import { useSession } from '@/hooks/useAuth'

/** Нэвтрээгүй бол `/login` руу шилжүүлнэ; нэвтэрсний дараа үргэлж захиалгын жагсаалт нээгдэнэ. */
export function RequireAuth() {
  const session = useSession()

  if (!session) return <Navigate to="/login" replace />
  return <Outlet />
}
