import type { EmptyStateContent } from '@oms/shared/types/common'

export const ORDER_PAGE_TEXT = {
  title: 'Миний захиалга',
  countSuffix: 'захиалга',
  loading: 'Ачаалж байна...',
  loadError: 'Захиалга ачаалахад алдаа гарлаа.',
  listLabel: 'Захиалгын жагсаалт',
} as const

export const ORDER_FILTER_TEXT = {
  sectionLabel: 'Хайлт ба төлөв',
  searchPlaceholder: 'Дугаар, огноо, барааны нэрээр хайх',
  statusLabel: 'Захиалгын төлөв шүүлтүүр',
} as const

export const ORDER_CARD_TEXT = {
  typesUnit: 'төрөл',
  boxesUnit: 'хайрцаг',
  total: 'Нийт дүн',
  details: 'Дэлгэрэнгүй',
} as const

export const ORDER_DETAIL_TEXT = {
  title: 'Захиалгын дэлгэрэнгүй',
  backLabel: 'Захиалгын жагсаалт руу буцах',
  loading: 'Ачаалж байна...',
  loadError: 'Захиалгын мэдээлэл ачаалахад алдаа гарлаа.',
  summaryLabel: 'Захиалгын мэдээлэл',
  code: 'Дугаар',
  createdAt: 'Захиалсан',
  status: 'Төлөв',
  payment: 'Төлбөр',
  note: 'Хүргэлтийн тэмдэглэл',
  items: 'Захиалсан бараа',
  total: 'Нийт дүн',
} as const

export const EMPTY_FILTERED_ORDERS: EmptyStateContent = {
  title: 'Тохирох захиалга олдсонгүй',
  description: 'Хайлтын үг эсвэл төлөвийн шүүлтүүрээ өөрчлөөд дахин оролдоно уу.',
}

export const EMPTY_ORDERS: Required<EmptyStateContent> = {
  title: 'Захиалга алга байна',
  description: 'Анхны захиалгаа өгөхөд энд харагдана.',
  actionLabel: 'Бараа үзэх',
}
