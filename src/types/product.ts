/** Ангиллын нэр — BE-ээс динамикаар ирнэ. */
export type ProductCategory = string

/** Үйлдвэрлэсэн улс — BE-ээс динамикаар ирнэ. */
export type ProductOrigin = string

export interface Product {
  id: string
  name: string
  category: ProductCategory
  /** Гарал үүсэл, ж: "Монгол", "Импорт" */
  origin: ProductOrigin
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
