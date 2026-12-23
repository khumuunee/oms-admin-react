import type { Toast, ToastInput } from '../types/toast'

export const TOAST_DURATION_MS = 3000

/**
 * Хуудас хооронд шилжихэд алга болохгүй, Provider шаардахгүй жижиг глобал toast store.
 * React-д `useToasts` (useSyncExternalStore)-ээр холбогдоно.
 */
let toasts: Toast[] = []
let nextId = 1
const listeners = new Set<() => void>()

const emit = () => listeners.forEach((listener) => listener())

export const toastStore = {
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
  getSnapshot(): Toast[] {
    return toasts
  },
  show(input: ToastInput): number {
    const id = nextId++
    toasts = [...toasts, { ...input, id }]
    emit()
    setTimeout(() => toastStore.dismiss(id), input.duration ?? TOAST_DURATION_MS)
    return id
  },
  dismiss(id: number) {
    if (!toasts.some((t) => t.id === id)) return
    toasts = toasts.filter((t) => t.id !== id)
    emit()
  },
}
