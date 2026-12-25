import { UserMenu as BaseUserMenu } from '@oms/ui/organisms/UserMenu'
import { useLogout, useSession } from '@/hooks/useAuth'
import { USER_MENU_ITEMS } from '@/lib/userMenu'

/** `@oms/ui`-ийн хэрэглэгчийн цэс + энэ аппын session, цэсний мөрүүд. */
export function UserMenu() {
  const session = useSession()
  const logout = useLogout()

  if (!session) return null

  return <BaseUserMenu user={session.user} items={USER_MENU_ITEMS} onLogout={logout} />
}
