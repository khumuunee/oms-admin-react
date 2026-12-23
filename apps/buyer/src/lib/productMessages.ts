import type { EmptyStateContent } from '@oms/shared/types/common'

export const PRODUCT_PAGE_TEXT = {
  title: 'Бараа',
  countSuffix: 'бараа',
  loading: 'Ачаалж байна...',
  loadError: 'Бараа ачаалахад алдаа гарлаа.',
  listLabel: 'Барааны жагсаалт',
} as const

export const PRODUCT_FILTER_TEXT = {
  sectionLabel: 'Хайлт ба ангилал',
  searchPlaceholder: 'Барааны нэрээр хайх...',
  categoryLabel: 'Ангилал шүүлтүүр',
} as const

export const PRODUCT_CARD_TEXT = {
  unitPrefix: '1 ширхэг ≈',
  add: 'Сагслах',
  addLabel: 'сагсанд нэмэх',
  remove: 'сагснаас хасах',
  quantity: 'хайрцагны тоо',
  decrease: 'тоо бууруулах',
  increase: 'тоо нэмэгдүүлэх',
} as const

export const EMPTY_FILTERED_PRODUCTS: EmptyStateContent = {
  title: 'Тохирох бараа олдсонгүй',
  description: 'Хайлтын үг эсвэл ангиллаа өөрчлөөд дахин оролдоно уу.',
}

export const EMPTY_PRODUCTS: EmptyStateContent = {
  title: 'Бараа алга байна',
  description: 'Захиалах боломжтой бараа нэмэгдэхэд энд харагдана.',
}
