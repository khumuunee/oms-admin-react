import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { Check, ChevronDown, Search } from 'lucide-react'
import type { Option } from '@oms/shared/types/common'
import { Input } from '../atoms/Input'
import { fieldClasses, fieldToneClasses, type FieldTone } from '../lib/styles'

export interface SearchableSelectProps<T extends string> {
  value: T
  options: Option<T>[]
  onChange: (value: T) => void
  label: string
  searchPlaceholder: string
  emptyText: string
  id?: string
  tone?: FieldTone
  className?: string
}

/** Утасны зураасыг үл тооно: "99114820" → "9911-4820" олдоно. */
const normalize = (text: string) => text.toLowerCase().replace(/[-\u2011]/g, '')

/** Бичсэн үг бүр нь (дараалал хамаагүй) агуулагдсан сонголтууд. */
function filterOptions<T extends string>(options: Option<T>[], query: string): Option<T>[] {
  const words = normalize(query).split(/\s+/).filter(Boolean)
  return options.filter((o) => words.every((word) => normalize(o.label).includes(word)))
}

/** Дарахад хайлтын талбартай жагсаалт нээгддэг сонголт (олон сонголттой үед). */
export function SearchableSelect<T extends string>({
  value,
  options,
  onChange,
  label,
  searchPlaceholder,
  emptyText,
  id,
  tone = 'white',
  className = '',
}: SearchableSelectProps<T>) {
  const listId = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)

  const selectedLabel = options.find((o) => o.value === value)?.label ?? ''
  const visible = filterOptions(options, query)
  const optionId = (index: number) => `${listId}-${index}`

  const openList = () => {
    setQuery('')
    setActiveIndex(Math.max(0, options.findIndex((o) => o.value === value)))
    setOpen(true)
  }

  const close = () => {
    setOpen(false)
    triggerRef.current?.focus()
  }

  const select = (option: Option<T>) => {
    onChange(option.value)
    close()
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const next = activeIndex + (e.key === 'ArrowDown' ? 1 : -1)
      setActiveIndex(Math.max(0, Math.min(visible.length - 1, next)))
    } else if (e.key === 'Enter') {
      // Гаднах формыг илгээхгүй
      e.preventDefault()
      if (visible[activeIndex]) select(visible[activeIndex])
    } else if (e.key === 'Escape') {
      e.preventDefault()
      close()
    }
  }

  return (
    <div
      className={`relative w-full ${className}`}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        id={id}
        aria-label={`${label}: ${selectedLabel}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        // Нээлттэй үед blur-ээр хаагдаад дахин нээгдэхээс сэргийлнэ
        onMouseDown={(e) => open && e.preventDefault()}
        onClick={() => (open ? close() : openList())}
        className={`${fieldClasses} ${fieldToneClasses[tone]} flex cursor-pointer items-center justify-between gap-2 px-3 text-left`}
      >
        <span className="truncate">{selectedLabel}</span>
        <ChevronDown
          size={18}
          aria-hidden="true"
          className={`shrink-0 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="absolute inset-x-0 top-full z-10 mt-1 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
          <div className="relative flex items-center">
            <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-3 text-slate-500" />
            <Input
              autoFocus
              role="combobox"
              aria-label={searchPlaceholder}
              aria-expanded
              aria-autocomplete="list"
              aria-controls={listId}
              aria-activedescendant={visible[activeIndex] && optionId(activeIndex)}
              autoComplete="off"
              placeholder={searchPlaceholder}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setActiveIndex(0)
              }}
              onKeyDown={handleKeyDown}
              className="pl-10"
            />
          </div>

          <ul
            id={listId}
            role="listbox"
            aria-label={label}
            // Хайлтын талбарын focus-ийг хадгална
            onMouseDown={(e) => e.preventDefault()}
            className="mt-2 max-h-60 overflow-y-auto overscroll-contain"
          >
            {visible.map((option, index) => {
              const selected = option.value === value
              const active = index === activeIndex
              return (
                <li
                  key={option.value}
                  id={optionId(index)}
                  ref={active ? (el) => el?.scrollIntoView({ block: 'nearest' }) : undefined}
                  role="option"
                  aria-selected={selected}
                  onClick={() => select(option)}
                  className={`flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm hover:bg-slate-100 ${
                    active ? 'bg-slate-100' : ''
                  } ${selected ? 'font-semibold text-blue-600' : 'text-slate-900'}`}
                >
                  {option.label}
                  {selected && <Check size={18} aria-hidden="true" className="shrink-0" />}
                </li>
              )
            })}
          </ul>
          {visible.length === 0 && (
            <p role="status" className="px-3 py-4 text-center text-sm text-slate-500">
              {emptyText}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
