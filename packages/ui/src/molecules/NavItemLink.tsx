import { NavLink } from 'react-router-dom'
import type { NavItem } from '../types/navigation'

export type NavItemLinkProps = NavItem

export function NavItemLink({ label, to, icon: Icon, badge = 0 }: NavItemLinkProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex flex-col items-center justify-center gap-1 rounded-lg py-1 transition-colors ${
          isActive ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <span className="relative">
            <Icon size={22} aria-hidden="true" fill={isActive ? 'currentColor' : 'none'} fillOpacity={isActive ? 0.15 : 0} />
            {badge > 0 && (
              <span className="absolute -top-1.5 left-3.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] leading-none font-semibold text-white tabular-nums">
                {badge}
              </span>
            )}
          </span>
          <span className="text-[11px] leading-[14px] font-medium">{label}</span>
        </>
      )}
    </NavLink>
  )
}
