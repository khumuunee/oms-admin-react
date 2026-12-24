import type { EmptyStateContent, Option } from '@oms/shared/types/common'
import type { PaymentTab } from '@/types/payment'

export const PAYMENT_PAGE_TEXT = {
  title: 'Тооцоо',
  tabsLabel: 'Тооцооны хэсэг',
  loading: 'Ачаалж байна...',
  loadError: 'Тооцооны мэдээлэл ачаалахад алдаа гарлаа.',
} as const

export const PAYMENT_TABS: Option<PaymentTab>[] = [
  { value: 'credit', label: 'Төлөх зээл' },
  { value: 'requests', label: 'Илгээсэн хүсэлт' },
]

export const CREDIT_BALANCE_TEXT = {
  title: 'Зээлийн үлдэгдэл',
  ordersUnit: 'захиалга',
  pending: 'Үүнээс хянагдаж буй',
} as const

export const PAYABLE_ORDERS_TEXT = {
  listLabel: 'Төлөх зээлийн захиалгууд',
  selectAll: 'Бүгдийг сонгох',
  boxesUnit: 'хайрцаг',
  typesUnit: 'төрөл',
  selectedUnit: 'захиалга сонгосон',
  pay: 'Төлбөр төлөх',
} as const

export const EMPTY_PAYABLE_ORDERS: EmptyStateContent = {
  title: 'Төлөх зээл алга байна',
  description: 'Зээлээр авсан захиалгаа хүлээж авсны дараа энд харагдана.',
}

export const EMPTY_PAYMENTS: EmptyStateContent = {
  title: 'Илгээсэн хүсэлт алга байна',
  description: 'Төлбөрийн хүсэлт илгээхэд энд харагдана.',
}

export const PAYMENT_CARD_TEXT = {
  listLabel: 'Илгээсэн төлбөрийн хүсэлтүүд',
  total: 'Нийт дүн',
  ordersUnit: 'захиалга',
  details: 'Дэлгэрэнгүй',
  returnReason: 'Буцаасан шалтгаан',
} as const

export const CREATE_PAYMENT_TEXT = {
  title: 'Төлбөр төлөх',
  backLabel: 'Тооцоо руу буцах',
  submit: 'Хүсэлт илгээх',
  submitting: 'Илгээж байна...',
  success: 'Төлбөрийн хүсэлт илгээгдлээ',
  confirmTitle: 'Мөнгөө шилжүүлсэн үү?',
  /** Өмнө нь нийт дүн залгагдана */
  confirmDescription: 'шилжүүлсэн бол хүсэлтээ илгээнэ үү. Админ шалгаж баталсны дараа зээл хаагдана.',
  confirm: 'Тийм, илгээх',
  cancel: 'Үгүй',
  errorTitle: 'Хүсэлт илгээгдсэнгүй',
  error: 'Төлбөрийн хүсэлт илгээхэд алдаа гарлаа. Мөнгөө дахин шилжүүлэхгүйгээр хүсэлтээ дахин илгээнэ үү.',
  errorDismiss: 'Ойлголоо',
} as const

export const BANK_ACCOUNT_TEXT = {
  title: 'Шилжүүлэх данс',
  hint: 'Доорх данс руу мөнгөө шилжүүлсний дараа хүсэлтээ илгээнэ үү.',
  bank: 'Банк',
  accountName: 'Хүлээн авагч',
  accountNumber: 'Дансны дугаар',
  amount: 'Шилжүүлэх дүн',
  description: 'Гүйлгээний утга',
  loading: 'Дансны мэдээлэл ачаалж байна...',
  loadError: 'Дансны мэдээлэл ачаалахад алдаа гарлаа.',
} as const

export const COPY_TEXT = {
  copy: 'хуулах',
  copied: 'хуулагдлаа',
  error: 'Хуулж чадсангүй',
} as const

export const PAYMENT_DETAIL_TEXT = {
  title: 'Төлбөрийн дэлгэрэнгүй',
  backLabel: 'Илгээсэн хүсэлтүүд рүү буцах',
  loading: 'Ачаалж байна...',
  loadError: 'Төлбөрийн мэдээлэл ачаалахад алдаа гарлаа.',
  summaryLabel: 'Төлбөрийн мэдээлэл',
  createdAt: 'Илгээсэн',
  approvedAt: 'Баталсан',
  returnedAt: 'Буцаасан',
  orderCount: 'Нийт захиалга',
  total: 'Нийт дүн',
  returnedHint: 'Төлөх боломжтой захиалга «Төлөх зээл» хэсэгт харагдана. Тэндээс хүсэлтээ дахин илгээж болно.',
} as const
