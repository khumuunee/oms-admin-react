import { ALL_CATEGORIES } from '@oms/shared/lib/products'
import type { Product } from '@oms/shared/types/product'
import type { ProductFilterState } from '@/types/product'

export const INITIAL_PRODUCT_FILTERS: ProductFilterState = { search: '', category: ALL_CATEGORIES }

export function filterProducts(products: Product[], { search, category }: ProductFilterState): Product[] {
  const query = search.trim().toLowerCase()
  return products.filter(
    (p) => (category === ALL_CATEGORIES || p.category === category) && (!query || p.name.toLowerCase().includes(query)),
  )
}
