/** Ангиллын нэр — BE-ээс динамикаар ирнэ. */
export type ProductCategory = string

export interface Product {
  id: string
  name: string
  category: ProductCategory
  /** Гарал үүсэл, ж: "Монгол", "Импорт" */
  origin: string
  /** Нэг хайрцаг дахь ширхэгийн тоо */
  unitsPerBox: number
  /** Нэг хайрцагны үнэ (₮) */
  boxPrice: number
  inStock: boolean
  imageUrl: string
}

export type StockFilter = 'all' | 'in-stock' | 'out-of-stock'

/** `ALL_CATEGORIES` эсвэл ангиллын нэр */
export type CategoryFilter = string

export interface ProductFilterState {
  search: string
  category: CategoryFilter
  stock: StockFilter
}
