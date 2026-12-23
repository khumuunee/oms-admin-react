import type { ReactNode } from 'react'
import { BottomNav } from '@/components/organisms/BottomNav'
import { MAIN_NAV_ITEMS } from '@/lib/navigation'

export interface MainLayoutProps {
  /** Хуудасны дээд толгой (ихэвчлэн `PageHeader`) */
  header?: ReactNode
  /**
   * Desktop-д зориулсан хажуугийн цэс. Desktop дизайн ирэхэд `Sidebar` organism үүсгээд
   * энд дамжуулна; одоогоор хоосон.
   */
  sidebar?: ReactNode
  /** Mobile доод цэс. `null` дамжуулбал нуугдана. */
  bottomNav?: ReactNode
  children: ReactNode
}

/**
 * Mobile-first хүрээ:
 *  - mobile: header → content → fixed bottom nav
 *  - md+:   sidebar (байвал) | header + content
 */
export function MainLayout({
  header,
  sidebar,
  bottomNav = <BottomNav items={MAIN_NAV_ITEMS} />,
  children,
}: MainLayoutProps) {
  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900 antialiased">
      {sidebar && <aside className="hidden shrink-0 md:flex">{sidebar}</aside>}

      <div className="flex min-w-0 flex-1 flex-col">
        {header}
        <main
          className={`mx-auto flex w-full max-w-7xl flex-1 flex-col gap-3 px-4 pt-4 md:px-6 md:pt-6 ${
            bottomNav ? 'pb-24' : 'pb-6'
          }`}
        >
          {children}
        </main>
      </div>

      {bottomNav}
    </div>
  )
}
