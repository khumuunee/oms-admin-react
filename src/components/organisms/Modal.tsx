import { useEffect, useRef, type ReactNode } from 'react'

export type ModalPlacement = 'center' | 'bottom' | 'left'

export interface ModalProps {
  open: boolean
  onClose: () => void
  /** Гарчгийн элементийн id (aria-labelledby) */
  labelledBy: string
  children: ReactNode
  /** `bottom`: дэлгэцийн доод талаас гарах bottom sheet, `left`: зүүн талаас гулсах цэс */
  placement?: ModalPlacement
  className?: string
}

const placementClasses: Record<ModalPlacement, string> = {
  center: 'm-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl border',
  bottom: 'mx-auto mt-auto mb-0 w-full max-w-lg rounded-t-2xl border-t',
  left: 'my-0 mr-auto ml-0 h-dvh max-h-none w-80 max-w-[85vw] rounded-r-2xl border-r transition-transform duration-200 ease-out motion-reduce:transition-none starting:open:-translate-x-full',
}

/** `<dialog>` дээр суурилсан нийтлэг pop-up. Нээх/хаах нь эцэг компонентын state-ээр. */
export function Modal({ open, onClose, labelledBy, children, placement = 'center', className = '' }: ModalProps) {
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
      className={`border-slate-200 bg-white p-0 shadow-xl backdrop:bg-slate-900/50 ${placementClasses[placement]} ${className}`}
    >
      {open && children}
    </dialog>
  )
}
