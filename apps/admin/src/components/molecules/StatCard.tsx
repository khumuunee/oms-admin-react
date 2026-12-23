import { ChevronRight, type LucideIcon } from 'lucide-react'
import { cardClasses } from '@oms/ui/lib/styles'

export interface StatCardProps {
  label: string
  value: string
  hint: string
  icon: LucideIcon
  /** Том дүн, дэвсгэртэй икон (тайлангийн гол үзүүлэлт) */
  featured?: boolean
  /** Өгвөл жижиг карт товч болж, дэлгэрэнгүйг нээнэ. */
  onClick?: () => void
  className?: string
}

/** Тайлангийн нэг үзүүлэлт: шошго, утга, тайлбар. */
export function StatCard({ label, value, hint, icon: Icon, featured = false, onClick, className = '' }: StatCardProps) {
  if (featured) {
    return (
      <div className={`${cardClasses} flex items-center justify-between gap-3 ${className}`}>
        <div className="flex min-w-0 flex-col gap-1">
          <span className="text-xs font-medium text-slate-500">{label}</span>
          <span className="font-headline text-[26px] leading-8 font-bold break-words text-slate-900 tabular-nums">{value}</span>
          <span className="text-sm text-green-700">{hint}</span>
        </div>
        <span className="flex size-13 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
          <Icon size={24} aria-hidden="true" />
        </span>
      </div>
    )
  }

  const content = (
    <>
      <span className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-500">{label}</span>
        <Icon size={18} aria-hidden="true" className="shrink-0 text-blue-600" />
      </span>
      <span className="font-headline text-xl leading-7 font-bold break-words text-slate-900 tabular-nums">{value}</span>
      <span className="flex items-center justify-between gap-1 text-xs text-slate-500 tabular-nums">
        {hint}
        {onClick && <ChevronRight size={16} aria-hidden="true" className="shrink-0" />}
      </span>
    </>
  )
  const classes = `${cardClasses} flex min-w-0 flex-col gap-1 ${className}`

  if (!onClick) return <div className={classes}>{content}</div>

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={onClick}
      className={`${classes} cursor-pointer text-left transition-colors hover:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none`}
    >
      {content}
    </button>
  )
}
