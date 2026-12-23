import { useMemo, useState } from 'react'
import type { Product } from '@oms/shared/types/product'
import { filterProducts, INITIAL_PRODUCT_FILTERS } from '@/lib/productFilters'
import type { ProductFilterState } from '@/types/product'

export function useProductFilters(products: Product[]) {
  const [filters, setFilters] = useState<ProductFilterState>(INITIAL_PRODUCT_FILTERS)

  const updateFilter = <K extends keyof ProductFilterState>(key: K, value: ProductFilterState[K]) =>
    setFilters((prev) => ({ ...prev, [key]: value }))

  const filtered = useMemo(() => filterProducts(products, filters), [products, filters])

  return { filters, updateFilter, filtered }
}
