import { useLocation } from 'react-router-dom'
import type { FromLocationState } from '@oms/shared/types/navigation'

const DEFAULT_PATH = '/orders'

/** Өмнөх хуудаснаас `state.from`-оор ирсэн хаяг, байхгүй бол захиалгын жагсаалт. */
export function useBackPath(): string {
  const { state } = useLocation()
  return (state as FromLocationState | null)?.from ?? DEFAULT_PATH
}
