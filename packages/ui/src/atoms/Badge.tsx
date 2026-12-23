import type { ReactNode } from 'react'

export type BadgeVariant = 'count' | 'primary' | 'muted' | 'warning' | 'info' | 'success' | 'danger'

export interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  className?: string
}

const outlined = 'border text-[11px] leading-[14px] font-medium'

const variantClasses: Record<BadgeVariant, string> = {
  count: 'bg-slate-200 text-slate-700 text-xs font-medium tabular-nums',
  /** Цэнхэр тоолуур (ж: "3 сонгосон") */
  primary: 'bg-blue-100 text-blue-800 text-xs font-medium tabular-nums',
  muted: `${outlined} border-slate-200 bg-slate-100 text-slate-700`,
  warning: `${outlined} border-amber-400 bg-amber-200 text-amber-950`,
  info: `${outlined} border-sky-400 bg-sky-200 text-sky-950`,
  success: `${outlined} border-green-400 bg-green-200 text-green-950`,
  danger: `${outlined} border-red-300 bg-red-100 text-red-800`,
}

export function Badge({ children, variant = 'count', className = '' }: BadgeProps) {
  return (
    <span
      role="status"
      className={`inline-flex shrink-0 items-center rounded-full px-2 py-1 ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
