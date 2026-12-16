import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

export type EmptyStateVariant = 'plain' | 'prominent'

export interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
  /** `prominent`: цэнхэр дугуй икон, том гарчиг, үйлдлийн товчтой (анхны хоосон төлөв). */
  variant?: EmptyStateVariant
  /** Доор харагдах үйлдэл (ж: "Бараа нэмэх" товч). */
  action?: ReactNode
  className?: string
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  variant = 'plain',
  action,
  className = '',
}: EmptyStateProps) {
  if (variant === 'prominent') {
    return (
      <div
        className={`flex flex-col items-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-6 text-center ${className}`}
      >
        <span className="mb-2 flex size-16 items-center justify-center rounded-full bg-blue-100 text-blue-700">
          <Icon size={24} aria-hidden="true" />
        </span>
        <p className="text-lg font-bold text-slate-900">{title}</p>
        <p className="max-w-60 text-sm text-slate-500">{description}</p>
        {action && <div className="mt-2 w-full">{action}</div>}
      </div>
    )
  }

  return (
    <div className={`flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-6 text-center ${className}`}>
      <Icon size={28} aria-hidden="true" className="text-slate-500" />
      <p className="text-[15px] leading-5 font-semibold text-slate-900">{title}</p>
      <p className="text-xs text-slate-500">{description}</p>
      {action}
    </div>
  )
}
