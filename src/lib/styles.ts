export type ButtonVariant = 'primary' | 'soft' | 'secondary' | 'danger' | 'dangerSoft'
export type ButtonSize = 'sm' | 'md'

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-blue-600 text-white hover:bg-blue-800 focus-visible:ring-blue-600',
  soft: 'bg-slate-100 text-blue-600 hover:bg-blue-100 focus-visible:ring-blue-600',
  secondary: 'bg-slate-100 text-slate-700 hover:bg-slate-200 focus-visible:ring-slate-400',
  danger: 'bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-600',
  dangerSoft: 'bg-red-50 text-red-600 hover:bg-red-100 focus-visible:ring-red-600',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'gap-1 rounded-lg px-2 py-1 text-[11px] leading-[14px] font-medium',
  md: 'min-h-10 gap-1 rounded-xl px-3 py-2 text-sm font-semibold',
}

export const buttonClasses = (variant: ButtonVariant = 'primary', size: ButtonSize = 'md') =>
  `inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-colors duration-150 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${variantClasses[variant]} ${sizeClasses[size]}`

export const fieldClasses =
  'h-11 w-full rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-500 transition-colors duration-150 ease-out focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none'
