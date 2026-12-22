export type ButtonVariant = 'primary' | 'soft' | 'tonal' | 'secondary' | 'outline' | 'danger' | 'dangerSoft'
export type ButtonSize = 'sm' | 'md'

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-blue-600 text-white hover:bg-blue-800 focus-visible:ring-blue-600',
  soft: 'bg-slate-100 text-blue-600 hover:bg-blue-100 focus-visible:ring-blue-600',
  /** Цэнхэр дэвсгэртэй, hover-т бүрэн цэнхэр болно (картын "Дэлгэрэнгүй"). */
  tonal: 'bg-blue-100 text-blue-800 hover:bg-blue-600 hover:text-white focus-visible:ring-blue-600',
  secondary: 'bg-slate-100 text-slate-700 hover:bg-slate-200 focus-visible:ring-slate-400',
  /** Хүрээтэй саарал (картын "Хүргэлт"). */
  outline: 'border border-slate-200 bg-slate-100 text-slate-900 hover:bg-slate-200 focus-visible:ring-blue-600',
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
  'h-11 w-full rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-500 transition-colors duration-150 ease-out focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none'

/** `muted`: цагаан карт доторх саарал дэвсгэртэй талбар */
export type FieldTone = 'white' | 'muted'

export const fieldToneClasses: Record<FieldTone, string> = {
  white: 'bg-white',
  muted: 'bg-slate-100',
}

export type IconButtonVariant = 'primary' | 'ghost' | 'soft' | 'muted' | 'outline' | 'stepper' | 'danger' | 'onDark'
/** `wide`: картын доод мөрийн намхан, өргөн үйлдлийн товч */
export type IconButtonSize = 'md' | 'lg' | 'wide'

const iconVariantClasses: Record<IconButtonVariant, string> = {
  /** Хуудасны толгойн "шинээр үүсгэх" товч */
  primary: 'bg-blue-600 text-white hover:bg-blue-800 focus-visible:ring-offset-2',
  ghost: 'bg-white text-slate-900 hover:bg-slate-100',
  soft: 'bg-blue-100 text-blue-800 hover:bg-blue-600 hover:text-white',
  muted: 'bg-slate-100 text-slate-900 hover:bg-slate-200',
  outline: 'border border-slate-600 bg-slate-100 text-slate-900 hover:bg-slate-200',
  stepper: 'border border-slate-200 bg-slate-100 text-slate-900 hover:bg-slate-200',
  danger: 'text-slate-500 hover:bg-red-100 hover:text-red-800',
  /** Хар хөх (`brandSurfaceClasses`) дэвсгэр дээр */
  onDark: 'bg-white/10 text-white hover:bg-white/20 focus-visible:ring-white!',
}

const iconSizeClasses: Record<IconButtonSize, string> = {
  md: 'size-10 rounded-xl',
  lg: 'size-11 rounded-xl',
  wide: 'h-8 w-12 rounded-lg',
}

/** Зөвхөн икон бүхий дөрвөлжин товч (button эсвэл Link-д). */
export const iconButtonClasses = (variant: IconButtonVariant = 'ghost', size: IconButtonSize = 'md') =>
  `inline-flex shrink-0 items-center justify-center transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:cursor-not-allowed disabled:opacity-50 ${iconVariantClasses[variant]} ${iconSizeClasses[size]}`

/** Логоны хар хөх дэвсгэр (нэвтрэх хуудас, хэрэглэгчийн цэсний толгой). */
export const brandSurfaceClasses =
  'bg-[#0e2745] bg-[radial-gradient(circle_at_50%_15%,rgb(37_99_235/0.35),transparent_60%)]'

/** Цагаан карт (форм доторх бүлэг, тохиргооны мөр). */
export const cardClasses = 'rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]'
