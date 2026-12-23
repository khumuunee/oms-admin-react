import type { EmptyStateContent, Option } from '@oms/shared/types/common'
import type { BuyerPaymentChoice } from '@/types/order'

export const ORDER_PAGE_TEXT = {
  title: 'Миний захиалга',
  countSuffix: 'захиалга',
  createLabel: 'Захиалга үүсгэх',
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
  edit: 'Засах',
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

export const CREATE_ORDER_TEXT = {
  title: 'Шинэ захиалга',
  backLabel: 'Захиалгын жагсаалт руу буцах',
  loading: 'Ачаалж байна...',
  loadError: 'Барааны мэдээлэл ачаалахад алдаа гарлаа.',
  submit: 'Захиалах',
  submitting: 'Илгээж байна...',
  success: 'Захиалга амжилттай илгээгдлээ',
  errorTitle: 'Захиалга илгээгдсэнгүй',
  error: 'Захиалга илгээхэд алдаа гарлаа. Дахин оролдоно уу.',
  errorDismiss: 'Ойлголоо',
} as const

export const EDIT_ORDER_TEXT = {
  title: 'Захиалга засах',
  submit: 'Хадгалах',
  submitting: 'Хадгалж байна...',
  success: 'Захиалга амжилттай засагдлаа',
  errorTitle: 'Хадгалж чадсангүй',
  error: 'Захиалгыг засахад алдаа гарлаа. Захиалга баталгаажсан бол засах боломжгүй.',
  errorDismiss: 'Ойлголоо',
} as const

export const ORDER_DETAILS_TEXT = {
  sectionLabel: 'Төлбөр ба тэмдэглэл',
  payment: 'Төлбөрийн нөхцөл',
  note: 'Хүргэлтийн тэмдэглэл (заавал биш)',
  notePlaceholder: 'Жишээ: Агуулахын 2-р хаалгаар буулгана',
} as const

export const PAYMENT_CHOICES: Option<BuyerPaymentChoice>[] = [
  { value: 'direct', label: 'Шууд төлөх' },
  { value: 'credit', label: 'Зээлээр авах' },
]

export const ORDER_ITEMS_TEXT = {
  title: 'Захиалах бараа',
  typesUnit: 'төрөл',
  boxUnit: 'хайрцаг',
  pieceUnit: 'ш',
  subtotal: 'Дүн',
  outOfStock: 'Дууссан',
  remove: 'хасах',
  quantity: 'хайрцагны тоо',
  decrease: 'тоо бууруулах',
  increase: 'тоо нэмэгдүүлэх',
  add: 'Бараа нэмэх',
  emptyTitle: 'Бараа сонгоогүй байна',
  emptyDescription: 'Доорх "Бараа нэмэх" товчоор захиалах бараагаа сонгоно уу.',
} as const

export const ADD_ORDER_ITEM_TEXT = {
  title: 'Бараа нэмэх',
  closeLabel: 'Хаах',
  searchPlaceholder: 'Барааны нэрээр хайх...',
  categoryLabel: 'Барааны ангилал',
  addLabel: 'Нэмэх',
  /** Захиалгад бараа орсон үед: тоо засах, хасах ч багтана */
  updateLabel: 'Шинэчлэх',
  countUnit: 'бараа',
  quantityLabel: 'хайрцагны тоо',
  decreaseLabel: 'тоо бууруулах',
  increaseLabel: 'тоо нэмэгдүүлэх',
  boxUnit: 'хайрцаг',
  empty: 'Тохирох бараа олдсонгүй.',
} as const

/** Дууссан эсвэл каталогоос хасагдсан бараатай үед */
export const BLOCKED_ITEMS_TEXT = {
  title: 'Захиалах боломжгүй бараа байна',
  description: 'Дууссан эсвэл худалдаанаас хасагдсан барааг захиалгаас хасаж байж илгээнэ.',
  remove: 'Захиалгаас хасах',
} as const

export const EMPTY_FILTERED_ORDERS: EmptyStateContent = {
  title: 'Тохирох захиалга олдсонгүй',
  description: 'Хайлтын үг эсвэл төлөвийн шүүлтүүрээ өөрчлөөд дахин оролдоно уу.',
}

export const EMPTY_ORDERS: Required<EmptyStateContent> = {
  title: 'Захиалга алга байна',
  description: 'Анхны захиалгаа өгөхөд энд харагдана.',
  actionLabel: 'Захиалга үүсгэх',
}
