import { useEffect, useRef, type ReactNode } from 'react'

export interface ModalProps {
  open: boolean
  onClose: () => void
  /** Гарчгийн элементийн id (aria-labelledby) */
  labelledBy: string
  children: ReactNode
  className?: string
}

/** `<dialog>` дээр суурилсан нийтлэг pop-up. Нээх/хаах нь эцэг компонентын state-ээр. */
export function Modal({ open, onClose, labelledBy, children, className = '' }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onCancel={(e) => {
        e.preventDefault() // Esc — state-ээр хаана
        onClose()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose() // backdrop дарсан
      }}
      className={`m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-slate-200 bg-white p-0 shadow-xl backdrop:bg-slate-900/50 ${className}`}
    >
      {open && children}
    </dialog>
  )
}
