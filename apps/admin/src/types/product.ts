import type { CategoryFilter, Product, ProductCategory, ProductOrigin } from '@oms/shared/types/product'

export type StockFilter = 'all' | 'in-stock' | 'out-of-stock'

export interface ProductFilterState {
  search: string
  category: CategoryFilter
  stock: StockFilter
}

/** Бараа үүсгэх / засах үед API руу илгээх өгөгдөл. */
export type ProductInput = Omit<Product, 'id'>

/**
 * Формын төлөв. Тоон талбаруудыг input-д бичиж байх үед хоосон байж болох тул
 * зөвхөн цифр агуулсан string-ээр хадгална.
 */
export interface ProductFormValues {
  name: string
  category: ProductCategory
  origin: ProductOrigin
  /** ж: "180000" */
  boxPrice: string
  /** ж: "20" */
  unitsPerBox: string
  inStock: boolean
  imageUrl: string
}

/** Шинээр нэмэх боломжтой сонголтын жагсаалт (select + "+" товч). */
export type ProductOptionKind = 'category' | 'origin'
