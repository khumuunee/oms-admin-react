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

/** `ALL_CATEGORIES` эсвэл ангиллын нэр */
export type CategoryFilter = string
