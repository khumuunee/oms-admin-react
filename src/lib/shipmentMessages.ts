import type { EmptyStateContent } from '@/types/common'

export const SHIPMENT_PAGE_TEXT = {
  title: 'Ачилт',
  countSuffix: 'ачилт',
  createLabel: 'Ачилт үүсгэх',
  loading: 'Ачаалж байна...',
  loadError: 'Ачилт ачаалахад алдаа гарлаа.',
} as const

export const SHIPMENT_FILTER_TEXT = {
  sectionLabel: 'Захаар хайх',
  marketLabel: 'Зах сонгох',
  allMarkets: 'Бүх зах',
} as const

export const SHIPMENT_CARD_TEXT = {
  listLabel: 'Ачилтын жагсаалт',
  ordersUnit: 'захиалга',
  typesUnit: 'төрлийн бараа',
  boxesUnit: 'хайрцаг бараа',
  delivery: 'Хүргэлт',
  details: 'Дэлгэрэнгүй',
} as const

/** Шүүлтүүрт тохирох ачилт байхгүй үед */
export const EMPTY_FILTERED_SHIPMENTS: EmptyStateContent = {
  title: 'Тохирох ачилт олдсонгүй',
  description: 'Өөр зах сонгоод дахин шалгана уу.',
}

/** Огт ачилт үүсээгүй үед */
export const EMPTY_SHIPMENTS: EmptyStateContent = {
  title: 'Ачилт алга байна',
  description: '"Ачилт үүсгэх" товчоор шинэ ачилт нэмнэ үү.',
}
