import type { InputHTMLAttributes } from 'react'

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>

export function Checkbox({ className = '', ...props }: CheckboxProps) {
  return (
    <input
      type="checkbox"
      className={`size-5 shrink-0 cursor-pointer rounded accent-blue-600 focus-visible:ring-2 focus-visible:ring-blue-600/25 focus-visible:outline-none ${className}`}
      {...props}
    />
  )
}
