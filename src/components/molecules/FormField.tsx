import type { ReactNode } from 'react'

export interface FormFieldProps {
  label: string
  htmlFor: string
  required?: boolean
  /** Карт доторх жижиг шошго */
  compact?: boolean
  children: ReactNode
  className?: string
}

export function FormField({ label, htmlFor, required = false, compact = false, children, className = '' }: FormFieldProps) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={htmlFor} className={compact ? 'text-xs font-medium text-slate-700' : 'text-sm font-semibold text-slate-900'}>
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-red-600">
            *
          </span>
        )}
      </label>
      {children}
    </div>
  )
}
