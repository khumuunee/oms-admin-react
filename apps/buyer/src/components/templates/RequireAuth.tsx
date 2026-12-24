import { Fragment } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useSession } from '@/hooks/useAuth'
import { loginPath } from '@/lib/navigation'

/** Нэвтрээгүй бол `/login` руу шилжүүлнэ; нэвтэрсний дараа үргэлж захиалгын жагсаалт нээгдэнэ. */
export function RequireAuth() {
  const session = useSession()

  if (!session) return <Navigate to={loginPath} replace />
  // key: өөр tab-д хэрэглэгч солигдвол өмнөх хүний бөглөж байсан зүйл (ж: захиалгын ноорог) үлдэхгүй.
  return (
    <Fragment key={session.user.id}>
      <Outlet />
    </Fragment>
  )
}
