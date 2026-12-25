import { useState } from 'react'
import { LogOut, UserRound, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { formatPhone } from '@oms/shared/lib/phone'
import { USER_MENU_TEXT } from '@oms/shared/lib/userMenu'
import type { FromLocationState } from '@oms/shared/types/navigation'
import { Button } from '../atoms/Button'
import { IconButton } from '../atoms/IconButton'
import { Logo } from '../atoms/Logo'
import { brandSurfaceClasses } from '../lib/styles'
import { ConfirmDialog } from './ConfirmDialog'
import { Modal } from './Modal'
import type { NavItem } from '../types/navigation'

export interface UserMenuProps {
  /** `phone`: улсын кодгүй 8 орон */
  user: { name: string; phone: string }
  items: NavItem[]
  /** Гарахыг баталгаажуулсны дараа */
  onLogout: () => void
  isLoggingOut?: boolean
}

/** Профайл icon + зүүн талаас гарах хэрэглэгчийн цэс. */
export function UserMenu({ user, items, onLogout, isLoggingOut = false }: UserMenuProps) {
  const [open, setOpen] = useState(false)
  const [confirmingLogout, setConfirmingLogout] = useState(false)
  const { pathname } = useLocation()

  const linkState: FromLocationState = { from: pathname }

  return (
    <>
      <IconButton icon={UserRound} label={USER_MENU_TEXT.open} variant="muted" aria-haspopup="dialog" onClick={() => setOpen(true)} />

      <Modal open={open} onClose={() => setOpen(false)} labelledBy="user-menu-name" placement="left">
        <div className="flex h-full flex-col">
          <div className={`relative flex shrink-0 flex-col items-center gap-4 px-4 pt-6 pb-5 text-center ${brandSurfaceClasses}`}>
            <Logo className="w-16" />
            <div className="w-full min-w-0">
              <h2 id="user-menu-name" className="truncate text-base font-bold text-white">
                {user.name}
              </h2>
              <p className="text-sm text-blue-100">{formatPhone(user.phone)}</p>
            </div>
            <IconButton
              icon={X}
              label={USER_MENU_TEXT.close}
              variant="onDark"
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3"
            />
          </div>

          <nav aria-label={USER_MENU_TEXT.navLabel} className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto p-2">
            {items.map(({ label, to, icon: Icon }) => (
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
              className="h-11 w-full disabled:opacity-60"
              disabled={isLoggingOut}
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
        onConfirm={() => {
          setConfirmingLogout(false)
          onLogout()
        }}
        onCancel={() => setConfirmingLogout(false)}
      />
    </>
  )
}
