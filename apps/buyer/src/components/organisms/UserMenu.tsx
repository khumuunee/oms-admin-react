import { AlertDialog } from '@oms/ui/organisms/AlertDialog'
import { UserMenu as BaseUserMenu } from '@oms/ui/organisms/UserMenu'
import { useLogout, useSession } from '@/hooks/useAuth'
import { LOGOUT_ERROR_TEXT } from '@/lib/authMessages'
import { USER_MENU_ITEMS } from '@/lib/userMenu'

/** `@oms/ui`-ийн хэрэглэгчийн цэс + энэ аппын session, цэсний мөрүүд, гарах үеийн алдаа. */
export function UserMenu() {
  const session = useSession()
  const logout = useLogout()

  if (!session) return null

  return (
    <>
      <BaseUserMenu
        user={session.user}
        items={USER_MENU_ITEMS}
        onLogout={() => logout.mutate()}
        isLoggingOut={logout.isPending}
      />
      <AlertDialog
        open={logout.isError}
        title={LOGOUT_ERROR_TEXT.title}
        description={LOGOUT_ERROR_TEXT.description}
        dismissLabel={LOGOUT_ERROR_TEXT.dismiss}
        onClose={logout.reset}
      />
    </>
  )
}
