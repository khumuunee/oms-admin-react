import type { EmptyStateContent } from '@oms/shared/types/common'

export const ORDER_PAGE_TEXT = {
  title: 'Захиалга',
  countSuffix: 'захиалга',
  createLabel: 'Захиалга үүсгэх',
  reportLabel: 'Захиалгын тайлан',
  loading: 'Ачаалж байна...',
  loadError: 'Захиалга ачаалахад алдаа гарлаа.',
  statusError: 'Захиалгын төлөв өөрчлөхөд алдаа гарлаа. Дахин оролдоно уу.',
} as const

export const ORDER_FILTER_TEXT = {
  sectionLabel: 'Хайлт ба төлөв',
  searchPlaceholder: 'Утасны дугаар, лангуу, нэрээр хайх',
  statusLabel: 'Захиалгын төлөв шүүлтүүр',
} as const

export const ORDER_CARD_TEXT = {
  listLabel: 'Харилцагчдын захиалгын жагсаалт',
  itemsLabel: 'Захиалсан бараа',
  typesUnit: 'төрөл',
  boxesPrefix: 'Нийт',
  boxesUnit: 'хайрцаг',
  totalLabel: 'Нийт дүн',
  edit: 'Засах',
  view: 'Харах',
  confirm: 'Баталгаажуулах',
  revert: 'Буцаах',
  handOver: 'Хүлээлцэх',
} as const

export const EMPTY_ORDERS_CONTENT: EmptyStateContent = {
  title: 'Тохирох захиалга олдсонгүй',
  description: 'Хайлтын үг эсвэл төлөвийн шүүлтүүрээ өөрчлөөд дахин оролдоно уу.',
}

export const CREATE_ORDER_TEXT = {
  title: 'Шинэ захиалга',
  subtitle: 'Харилцагчийн өмнөөс',
  backLabel: 'Захиалгын жагсаалт руу буцах',
  loading: 'Ачаалж байна...',
  loadError: 'Харилцагч, барааны мэдээлэл ачаалахад алдаа гарлаа.',
  submitLabel: 'Захиалга үүсгэх',
  submittingLabel: 'Үүсгэж байна...',
  success: 'Захиалга амжилттай үүслээ',
  errorTitle: 'Захиалга үүссэнгүй',
  error: 'Захиалга үүсгэхэд алдаа гарлаа. Мэдээллээ шалгаад дахин оролдоно уу.',
  errorDismiss: 'Ойлголоо',
} as const

export const EDIT_ORDER_TEXT = {
  title: 'Захиалга засах',
  viewTitle: 'Захиалгын дэлгэрэнгүй',
  subtitle: 'Захиалгын мэдээлэл',
  backLabel: 'Захиалгын жагсаалт руу буцах',
  loading: 'Ачаалж байна...',
  loadError: 'Захиалгын мэдээлэл ачаалахад алдаа гарлаа.',
  submitLabel: 'Хадгалах',
  submittingLabel: 'Хадгалж байна...',
  success: 'Захиалга амжилттай засагдлаа',
  errorTitle: 'Хадгалж чадсангүй',
  error: 'Захиалгыг засахад алдаа гарлаа. Мэдээллээ шалгаад дахин оролдоно уу.',
  errorDismiss: 'Ойлголоо',
} as const

export const ORDER_CUSTOMER_TEXT = {
  title: 'Харилцагч',
  marketLabel: 'Зах сонгох',
  stallLabel: 'Лангуу сонгох',
} as const

export const ORDER_DETAILS_TEXT = {
  sectionLabel: 'Төлөв ба тэмдэглэл',
  statusLabel: 'Захиалгын төлөв',
  paymentLabel: 'Төлбөрийн нөхцөл',
  noteLabel: 'Хүргэлтийн тэмдэглэл (заавал биш)',
  notePlaceholder: 'Жишээ: Агуулахын 2-р хаалгаар буулгана',
} as const

export const HANDOVER_PAYMENT_TEXT = {
  title: 'Та төлбөрөө авсан уу?',
  description: 'Энэ захиалга «Шууд төлөх» нөхцөлтэй байна.',
  totalLabel: 'Нийт дүн',
  paid: 'Тийм',
  credit: 'Зээлээр болгох',
  closeLabel: 'Хаах',
} as const

export const ORDER_ITEMS_TEXT = {
  title: 'Захиалсан бараа',
  typesUnit: 'төрөл',
  boxUnit: 'хайрцаг',
  pieceUnit: 'ш',
  subtotalLabel: 'Дүн',
  removeLabel: 'хасах',
  quantityLabel: 'хайрцагны тоо',
  decreaseLabel: 'тоо бууруулах',
  increaseLabel: 'тоо нэмэгдүүлэх',
  addLabel: 'Бараа нэмэх',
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

export const ORDER_EDIT_SHEET_TEXT = {
  closeLabel: 'Хаах',
} as const
