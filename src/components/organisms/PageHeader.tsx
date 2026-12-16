import type { ReactNode } from 'react'
import { Badge } from '@/components/atoms/Badge'

export interface PageHeaderProps {
  title: string
  badge?: string
  action?: ReactNode
}

export function PageHeader({ title, badge, action }: PageHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-4 py-3 md:px-6 md:py-4">
        <div className="flex min-w-0 items-center gap-2">
          <h1 className="font-headline text-lg font-bold tracking-tight whitespace-nowrap text-slate-900 md:text-[22px]">
            {title}
          </h1>
          {badge && <Badge>{badge}</Badge>}
        </div>
        {action}
      </div>
    </header>
  )
}
