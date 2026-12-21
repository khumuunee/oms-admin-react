import { useState } from 'react'
import { LogOut, UserRound, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { Button } from '@/components/atoms/Button'
import { IconButton } from '@/components/atoms/IconButton'
import { ConfirmDialog } from '@/components/organisms/ConfirmDialog'
import { Modal } from '@/components/organisms/Modal'
import { useLogout, useSession } from '@/hooks/useAuth'
import { USER_MENU_TEXT } from '@/lib/authMessages'
import { formatPhone } from '@/lib/phone'
import { USER_MENU_ITEMS } from '@/lib/userMenu'
import type { FromLocationState } from '@/types/auth'

/** Профайл icon + зүүн талаас гарах хэрэглэгчийн цэс. */
export function UserMenu() {
  const [open, setOpen] = useState(false)
  const [confirmingLogout, setConfirmingLogout] = useState(false)
  const session = useSession()
  const logout = useLogout()
  const { pathname } = useLocation()

  if (!session) return null

  const linkState: FromLocationState = { from: pathname }

  return (
    <>
      <IconButton icon={UserRound} label={USER_MENU_TEXT.open} variant="muted" aria-haspopup="dialog" onClick={() => setOpen(true)} />

      <Modal open={open} onClose={() => setOpen(false)} labelledBy="user-menu-name" placement="left">
        <div className="flex h-full flex-col">
          <div className="flex items-start justify-between gap-2 border-b border-slate-200 p-4">
            <div className="min-w-0">
              <h2 id="user-menu-name" className="truncate text-base font-bold text-slate-900">
                {session.user.name}
              </h2>
              <p className="text-sm text-slate-500">{formatPhone(session.user.phone)}</p>
            </div>
            <IconButton icon={X} label={USER_MENU_TEXT.close} variant="muted" onClick={() => setOpen(false)} />
          </div>

          <nav aria-label={USER_MENU_TEXT.navLabel} className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto p-2">
            {USER_MENU_ITEMS.map(({ label, to, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                state={linkState}
                className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
              >
                <Icon size={20} aria-hidden="true" className="shrink-0 text-slate-500" />
                {label}
              </Link>
            ))}
          </nav>

          <div className="border-t border-slate-200 p-4">
            <Button
              variant="dangerSoft"
              className="h-11 w-full"
              onClick={() => {
                setOpen(false)
                setConfirmingLogout(true)
              }}
            >
              <LogOut size={18} aria-hidden="true" />
              {USER_MENU_TEXT.logout}
            </Button>
            <div className="mt-3 text-center text-xs text-slate-500">
              <p className="font-medium">{USER_MENU_TEXT.version}</p>
              <p>{USER_MENU_TEXT.copyright}</p>
            </div>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        open={confirmingLogout}
        title={USER_MENU_TEXT.logoutTitle}
        description={USER_MENU_TEXT.logoutQuestion}
        confirmLabel={USER_MENU_TEXT.logout}
        confirmVariant="danger"
        onConfirm={logout}
        onCancel={() => setConfirmingLogout(false)}
      />
    </>
  )
}
