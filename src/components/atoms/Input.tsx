import type { InputHTMLAttributes } from 'react'
import { fieldClasses } from '@/lib/styles'

export type InputProps = InputHTMLAttributes<HTMLInputElement>

export function Input({ className = '', ...props }: InputProps) {
  return <input className={`${fieldClasses} px-3 ${className}`} {...props} />
}
