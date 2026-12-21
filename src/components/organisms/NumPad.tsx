import { ChevronDown, Delete } from 'lucide-react'

export interface NumPadProps {
  open: boolean
  onDigit: (digit: string) => void
  onDelete: () => void
  onClose: () => void
}

const DIGITS = ['1', '2', '3', '4', '5', '6', '7', '8', '9']

const keyClasses =
  'flex h-14 touch-manipulation items-center justify-center rounded-xl text-2xl font-semibold text-slate-900 transition-colors duration-100 select-none'
const digitClasses = `${keyClasses} bg-white shadow-sm hover:bg-slate-50 active:bg-blue-100`
const actionClasses = `${keyClasses} hover:bg-slate-300/60 active:bg-slate-300`

/** Тоон талбар (PIN, утас) идэвхжихэд дэлгэцийн доороос гарч ирэх тоон товчлуур. */
export function NumPad({ open, onDigit, onDelete, onClose }: NumPadProps) {
  return (
    <div
      role="group"
      aria-label="Тоон товчлуур"
      inert={!open}
      // Товч дарахад талбар focus-оо алдахгүй (алдвал pad хаагдана).
      onMouseDown={(e) => e.preventDefault()}
      className={`fixed inset-x-0 bottom-0 z-40 rounded-t-2xl border-t border-slate-200 bg-slate-200 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(15,23,42,0.12)] transition-[translate,visibility] duration-250 ease-out motion-reduce:transition-none ${
        open ? 'visible translate-y-0' : 'invisible translate-y-full'
      }`}
    >
      <div className="mx-auto grid max-w-sm grid-cols-3 gap-2">
        {DIGITS.map((digit) => (
          <button key={digit} type="button" tabIndex={-1} onClick={() => onDigit(digit)} className={digitClasses}>
            {digit}
          </button>
        ))}
        <button type="button" tabIndex={-1} aria-label="Товчлуур нуух" onClick={onClose} className={actionClasses}>
          <ChevronDown size={26} aria-hidden="true" />
        </button>
        <button type="button" tabIndex={-1} onClick={() => onDigit('0')} className={digitClasses}>
          0
        </button>
        <button type="button" tabIndex={-1} aria-label="Арилгах" onClick={onDelete} className={actionClasses}>
          <Delete size={26} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
