import type { EmptyStateContent } from '@/types/common'

export const ORDER_PAGE_TEXT = {
  title: 'Захиалга',
  countSuffix: 'захиалга',
  createLabel: 'Захиалга',
  loading: 'Ачаалж байна...',
  loadError: 'Захиалга ачаалахад алдаа гарлаа.',
  createSuccess: 'Захиалга амжилттай үүслээ',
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
  title: 'Харилцагчийн өмнөөс захиалах',
  closeLabel: 'Хаах',
  customerLabel: 'Харилцагч сонгох',
  productsLabel: 'Бараа сонгох',
  noProducts: 'Захиалах боломжтой бараа алга.',
  boxUnit: 'хайрцаг',
  decreaseLabel: 'Бууруулах',
  increaseLabel: 'Нэмэх',
  totalLabel: 'Нийт дүн',
  submitLabel: 'Захиалга үүсгэх',
  submittingLabel: 'Үүсгэж байна...',
  loading: 'Ачаалж байна...',
  loadError: 'Харилцагч, барааны мэдээлэл ачаалахад алдаа гарлаа.',
  submitError: 'Захиалга үүсгэхэд алдаа гарлаа. Дахин оролдоно уу.',
} as const
