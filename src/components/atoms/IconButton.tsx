import type { ButtonHTMLAttributes } from 'react'
import type { LucideIcon } from 'lucide-react'
import { iconButtonClasses, type IconButtonSize, type IconButtonVariant } from '@/lib/styles'

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: LucideIcon
  /** Дэлгэц уншигчид зориулсан нэр (aria-label) */
  label: string
  variant?: IconButtonVariant
  size?: IconButtonSize
}

export function IconButton({
  icon: Icon,
  label,
  variant = 'ghost',
  size = 'md',
  type = 'button',
  className = '',
  ...props
}: IconButtonProps) {
  return (
    <button type={type} aria-label={label} className={`${iconButtonClasses(variant, size)} ${className}`} {...props}>
      <Icon size={20} aria-hidden="true" />
    </button>
  )
}
