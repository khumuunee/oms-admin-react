import type { CategoryFilter } from '@oms/shared/types/product'

export interface ProductFilterState {
  search: string
  category: CategoryFilter
}
