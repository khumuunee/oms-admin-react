import type { InputHTMLAttributes, Ref } from 'react'
import { fieldClasses, fieldToneClasses, type FieldTone } from '../lib/styles'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  tone?: FieldTone
  ref?: Ref<HTMLInputElement>
}

export function Input({ tone = 'white', className = '', ...props }: InputProps) {
  return <input className={`${fieldClasses} ${fieldToneClasses[tone]} px-3 ${className}`} {...props} />
}
