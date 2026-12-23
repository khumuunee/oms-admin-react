import { NavLink } from 'react-router-dom'
import type { NavItem } from '../types/navigation'

export type NavItemLinkProps = NavItem

export function NavItemLink({ label, to, icon: Icon }: NavItemLinkProps) {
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
          <Icon size={22} aria-hidden="true" fill={isActive ? 'currentColor' : 'none'} fillOpacity={isActive ? 0.15 : 0} />
          <span className="text-[11px] leading-[14px] font-medium">{label}</span>
        </>
      )}
    </NavLink>
  )
}
