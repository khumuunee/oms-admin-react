import type { ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '../atoms/Badge'
import { iconButtonClasses } from '../lib/styles'

export interface PageHeaderProps {
  title: string
  badge?: string
  action?: ReactNode
  /** Өгвөл зүүн талд буцах товч гарч, гарчиг голлоно (дэд хуудсанд). */
  backTo?: string
  backLabel?: string
  /** Буцах линкээр дамжуулах router state (ж: жагсаалтад тодруулах id) */
  backState?: unknown
  /** `backTo`-той хамт `subtitle` эсвэл `badge` өгвөл гарчиг зүүн талдаа, доороо тайлбартай харагдана. */
  subtitle?: string
  /** Үндсэн хуудсанд (`backTo`-гүй) гарчгийн зүүн талд харагдах хэрэглэгчийн цэс. */
  userMenu?: ReactNode
}

export function PageHeader({
  title,
  badge,
  action,
  backTo,
  backLabel = 'Буцах',
  backState,
  subtitle,
  userMenu,
}: PageHeaderProps) {
  if (backTo && (subtitle || badge)) {
    return (
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-4 py-3">
          <div className="flex min-w-0 items-center gap-2">
            <Link to={backTo} state={backState} aria-label={backLabel} className={`${iconButtonClasses('ghost')} border border-slate-200`}>
              <ArrowLeft size={18} aria-hidden="true" />
            </Link>
            <div className="flex min-w-0 flex-col">
              <div className="flex min-w-0 items-center gap-2">
                <h1 className="truncate font-headline text-lg leading-6 font-bold tracking-tight text-slate-900">{title}</h1>
                {badge && <Badge>{badge}</Badge>}
              </div>
              {subtitle && <span className="truncate text-xs text-slate-500">{subtitle}</span>}
            </div>
          </div>
          {action}
        </div>
      </header>
    )
  }

  if (backTo) {
    return (
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-[40px_1fr_40px] items-center gap-2 px-4 py-3">
          <Link to={backTo} state={backState} aria-label={backLabel} className={iconButtonClasses('ghost')}>
            <ArrowLeft size={22} aria-hidden="true" />
          </Link>
          <h1 className="truncate text-center text-lg font-bold tracking-tight text-slate-900">{title}</h1>
          <div className="flex justify-end">{action}</div>
        </div>
      </header>
    )
  }

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-4 py-3 md:px-6 md:py-4">
        <div className="flex min-w-0 items-center gap-3">
          {userMenu}
          <div className="flex min-w-0 flex-col items-start gap-0.5 sm:flex-row sm:items-center sm:gap-2">
            <h1 className="max-w-full truncate font-headline text-lg leading-6 font-bold tracking-tight text-slate-900 md:text-[22px]">
              {title}
            </h1>
            {badge && <Badge>{badge}</Badge>}
          </div>
        </div>
        {action}
      </div>
    </header>
  )
}
