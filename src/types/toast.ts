export type ToastTone = 'success' | 'error' | 'info'

export interface ToastInput {
  tone: ToastTone
  message: string
  /** Хэдэн ms-ийн дараа автоматаар алга болох. Анхдагч: `TOAST_DURATION_MS` */
  duration?: number
}

export interface Toast extends ToastInput {
  id: number
}
