import { Search } from 'lucide-react'
import { Input } from '@/components/atoms/Input'

export interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder: string
  label?: string
  id?: string
  /**
   * `false`: өөр `<form>` дотор байрлах үед (form дотор form хориотой) `<div role="search">` болно.
   */
  standalone?: boolean
}

export function SearchBar({ value, onChange, placeholder, label = placeholder, id, standalone = true }: SearchBarProps) {
  const content = (
    <>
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
        id={id}
        className="pl-10"
      />
    </>
  )

  const wrapperClasses = 'relative flex w-full items-center'

  return standalone ? (
    <form role="search" onSubmit={(e) => e.preventDefault()} className={wrapperClasses}>
      {content}
    </form>
  ) : (
    <div role="search" className={wrapperClasses}>
      {content}
    </div>
  )
}
