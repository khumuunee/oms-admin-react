import { useSyncExternalStore } from 'react'
import { toastStore } from '../lib/toastStore'
import type { Toast, ToastInput } from '../types/toast'

/** Toast харуулах / хаах үйлдлүүд (аль ч хуудаснаас). */
export function useToast() {
  return {
    show: (input: ToastInput) => toastStore.show(input),
    success: (message: string) => toastStore.show({ tone: 'success', message }),
    error: (message: string) => toastStore.show({ tone: 'error', message }),
    dismiss: (id: number) => toastStore.dismiss(id),
  }
}

/** Одоо харагдаж буй toast-ууд — `Toaster` organism ашиглана. */
export function useToasts(): Toast[] {
  return useSyncExternalStore(toastStore.subscribe, toastStore.getSnapshot, toastStore.getSnapshot)
}
