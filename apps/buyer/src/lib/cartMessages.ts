import type { EmptyStateContent, Option } from '@oms/shared/types/common'
import type { BuyerPaymentChoice } from '@/types/order'

export const CART_TEXT = {
  title: 'Сагс',
  typesUnit: 'төрөл',
  boxUnit: 'хайрцаг',
  pieceUnit: 'ш',
  subtotal: 'Дүн',
  listLabel: 'Сагсан дахь бараа',
  loading: 'Ачаалж байна...',
  loadError: 'Барааны мэдээлэл ачаалахад алдаа гарлаа.',
  outOfStock: 'Дууссан',
  submit: 'Захиалах',
  submitting: 'Илгээж байна...',
  success: 'Захиалга амжилттай илгээгдлээ',
  errorTitle: 'Захиалга илгээгдсэнгүй',
  error: 'Захиалга илгээхэд алдаа гарлаа. Сагс тань хэвээр байгаа тул дахин оролдоно уу.',
  errorDismiss: 'Ойлголоо',
} as const

/** Дууссан эсвэл каталогоос хасагдсан бараатай үед */
export const CART_BLOCKED_TEXT = {
  title: 'Захиалах боломжгүй бараа байна',
  description: 'Дууссан эсвэл худалдаанаас хасагдсан барааг сагснаас хасаж байж захиална.',
  remove: 'Сагснаас хасах',
} as const

export const CART_DETAILS_TEXT = {
  sectionLabel: 'Төлбөр ба тэмдэглэл',
  payment: 'Төлбөрийн нөхцөл',
  note: 'Хүргэлтийн тэмдэглэл (заавал биш)',
  notePlaceholder: 'Жишээ: Агуулахын 2-р хаалгаар буулгана',
} as const

export const PAYMENT_CHOICES: Option<BuyerPaymentChoice>[] = [
  { value: 'direct', label: 'Шууд төлөх' },
  { value: 'credit', label: 'Зээлээр авах' },
]

export const EMPTY_CART: Required<EmptyStateContent> = {
  title: 'Сагс хоосон байна',
  description: 'Барааны жагсаалтаас захиалах бараагаа нэмнэ үү.',
  actionLabel: 'Бараа үзэх',
}
