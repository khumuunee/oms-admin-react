import type { ReactNode } from 'react'

export interface SummaryRowProps {
  label: string
  value: ReactNode
  className?: string
}

/** Хураангуй картын "шошго — утга" мөр. */
export function SummaryRow({ label, value, className = '' }: SummaryRowProps) {
  return (
    <div className={`flex items-center justify-between gap-2 ${className}`}>
      <span className="text-xs text-slate-500">{label}</span>
      <span className="text-sm font-semibold text-slate-900 tabular-nums">{value}</span>
    </div>
  )
}
