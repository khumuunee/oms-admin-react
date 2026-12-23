import { useLocation } from 'react-router-dom'
import type { FromLocationState } from '@/types/auth'

const DEFAULT_PATH = '/products'

/** Өмнөх хуудаснаас `state.from`-оор ирсэн хаяг, байхгүй бол барааны жагсаалт. */
export function useBackPath(): string {
  const { state } = useLocation()
  return (state as FromLocationState | null)?.from ?? DEFAULT_PATH
}
