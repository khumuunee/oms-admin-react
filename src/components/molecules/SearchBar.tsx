import { Search } from 'lucide-react'
import { Input } from '@/components/atoms/Input'

export interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder: string
  label?: string
}

export function SearchBar({ value, onChange, placeholder, label = placeholder }: SearchBarProps) {
  return (
    <form role="search" onSubmit={(e) => e.preventDefault()} className="relative flex w-full items-center">
      <Search
        size={18}
        aria-hidden="true"
        className="pointer-events-none absolute left-3 text-slate-500"
      />
      <Input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={label}
        className="pl-10"
      />
    </form>
  )
}
