import { ALL_CATEGORIES } from '@oms/shared/lib/products'
import type { Option } from '@oms/shared/types/common'
import type { Product } from '@oms/shared/types/product'
import type { ProductFilterState, StockFilter } from '@/types/product'

export const INITIAL_PRODUCT_FILTERS: ProductFilterState = {
  search: '',
  category: ALL_CATEGORIES,
  stock: 'all',
}

export const STOCK_FILTER_OPTIONS: Option<StockFilter>[] = [
  { value: 'all', label: 'Бүгд' },
  { value: 'in-stock', label: 'Бэлэн' },
  { value: 'out-of-stock', label: 'Дууссан' },
]

export function filterProducts(products: Product[], { search, category, stock }: ProductFilterState): Product[] {
  const query = search.trim().toLowerCase()
  return products.filter(
    (p) =>
      (category === ALL_CATEGORIES || p.category === category) &&
      (stock === 'all' || (stock === 'in-stock' ? p.inStock : !p.inStock)) &&
      (!query || p.name.toLowerCase().includes(query)),
  )
}
