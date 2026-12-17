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
  const iconSize = size === 'sm' || size === 'wide' ? 16 : 20

  return (
    <button type={type} aria-label={label} className={`${iconButtonClasses(variant, size)} ${className}`} {...props}>
      <Icon size={iconSize} aria-hidden="true" />
    </button>
  )
}
