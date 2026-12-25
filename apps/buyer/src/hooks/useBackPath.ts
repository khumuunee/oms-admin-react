import { useLocation } from 'react-router-dom'
import { orderListPath } from '@/lib/navigation'
import type { FromLocationState } from '@oms/shared/types/navigation'

/** Өмнөх хуудаснаас `state.from`-оор ирсэн хаяг, байхгүй бол захиалгын жагсаалт. */
export function useBackPath(): string {
  const { state } = useLocation()
  return (state as FromLocationState | null)?.from ?? orderListPath
}
