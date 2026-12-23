import type { Option } from '@/types/common'
import type { CategoryFilter, Product, ProductCategory, ProductFilterState, StockFilter } from '@/types/product'

export const ALL_CATEGORIES = 'all'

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

export function toCategoryOptions(categories: ProductCategory[]): Option<CategoryFilter>[] {
  return [{ value: ALL_CATEGORIES, label: 'Бүгд' }, ...categories.map((c) => ({ value: c, label: c }))]
}

export function filterProducts(products: Product[], { search, category, stock }: ProductFilterState): Product[] {
  const query = search.trim().toLowerCase()
  return products.filter(
    (p) =>
      (category === ALL_CATEGORIES || p.category === category) &&
      (stock === 'all' || (stock === 'in-stock' ? p.inStock : !p.inStock)) &&
      (!query || p.name.toLowerCase().includes(query)),
  )
}

/** Нэг ширхэгийн ойролцоо үнэ */
export function getUnitPrice({ boxPrice, unitsPerBox }: Product): number {
  return calcUnitPrice(boxPrice, unitsPerBox)
}

/** Хайрцагны үнэ / ширхэг. Ширхэг 0 бол 0. */
export function calcUnitPrice(boxPrice: number, unitsPerBox: number): number {
  return unitsPerBox > 0 ? Math.round(boxPrice / unitsPerBox) : 0
}
