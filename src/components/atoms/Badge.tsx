import type { ReactNode } from 'react'

export type BadgeVariant = 'count' | 'muted'

export interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  className?: string
}

const variantClasses: Record<BadgeVariant, string> = {
  count: 'bg-slate-200 text-slate-700 text-xs font-medium tabular-nums',
  muted: 'border border-slate-200 bg-slate-100 text-slate-700 text-[11px] leading-[14px] font-medium',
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
