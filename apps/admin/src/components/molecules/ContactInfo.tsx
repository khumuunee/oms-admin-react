import { Phone, User } from 'lucide-react'

export interface ContactInfoProps {
  name: string
  phone: string
  className?: string
}

export function ContactInfo({ name, phone, className = '' }: ContactInfoProps) {
  return (
    <div
      aria-live="polite"
      className={`flex flex-col gap-1 rounded-lg border border-slate-200 bg-slate-100 p-2 text-xs text-slate-700 ${className}`}
    >
      <span className="flex items-center gap-1">
        <User size={15} aria-hidden="true" className="shrink-0" />
        {name}
      </span>
      <span className="flex items-center gap-1 tabular-nums">
        <Phone size={15} aria-hidden="true" className="shrink-0" />
        {phone}
      </span>
    </div>
  )
}
