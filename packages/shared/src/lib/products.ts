import type { Option } from '../types/common'
import type { CategoryFilter, Product, ProductCategory } from '../types/product'

export const ALL_CATEGORIES = 'all'

export function toCategoryOptions(categories: ProductCategory[]): Option<CategoryFilter>[] {
  return [{ value: ALL_CATEGORIES, label: 'Бүгд' }, ...categories.map((c) => ({ value: c, label: c }))]
}

/** Нэг ширхэгийн ойролцоо үнэ */
export function getUnitPrice({ boxPrice, unitsPerBox }: Product): number {
  return calcUnitPrice(boxPrice, unitsPerBox)
}

/** Хайрцагны үнэ / ширхэг. Ширхэг 0 бол 0. */
export function calcUnitPrice(boxPrice: number, unitsPerBox: number): number {
  return unitsPerBox > 0 ? Math.round(boxPrice / unitsPerBox) : 0
}
