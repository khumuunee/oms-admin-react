import { NavItemLink } from '@/components/molecules/NavItemLink'
import type { NavItem } from '@/types/navigation'

export interface BottomNavProps {
  items: NavItem[]
  label?: string
  /** Desktop sidebar нэмэгдэхэд `md:hidden` дамжуулж нууна. */
  className?: string
}

export function BottomNav({ items, label = 'Үндсэн цэс', className = '' }: BottomNavProps) {
  return (
    <nav
      aria-label={label}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white px-1 py-2 ${className}`}
    >
      <div
        className="mx-auto grid max-w-lg gap-1"
        style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
      >
        {items.map((item) => (
          <NavItemLink key={item.to} {...item} />
        ))}
      </div>
    </nav>
  )
}
