import type { EmptyStateContent } from '@oms/shared/types/common'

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
  statusLabel: 'Ачилтын төлөв шүүлтүүр',
  allStatuses: 'Бүгд',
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
  description: 'Өөр зах эсвэл төлөв сонгоод дахин шалгана уу.',
}

/** Огт ачилт үүсээгүй үед */
export const EMPTY_SHIPMENTS: EmptyStateContent = {
  title: 'Ачилт алга байна',
  description: 'Баруун дээд булангийн товчоор шинэ ачилт нэмнэ үү.',
}

export const SHIPMENT_CREATE_TEXT = {
  title: 'Ачилт үүсгэх',
  backLabel: 'Ачилтын жагсаалт руу буцах',
  loading: 'Ачаалж байна...',
  loadError: 'Захын мэдээлэл ачаалахад алдаа гарлаа.',
  submitLabel: 'Ачилт үүсгэх',
  submittingLabel: 'Үүсгэж байна...',
  success: 'Ачилт амжилттай үүслээ',
  errorTitle: 'Ачилт үүссэнгүй',
  error: 'Ачилт үүсгэхэд алдаа гарлаа. Дахин оролдоно уу.',
  errorDismiss: 'Ойлголоо',
} as const

export const SHIPMENT_EDIT_TEXT = {
  title: 'Ачилт засах',
  viewTitle: 'Ачилтын дэлгэрэнгүй',
  backLabel: 'Ачилтын жагсаалт руу буцах',
  loading: 'Ачаалж байна...',
  loadError: 'Ачилтын мэдээлэл ачаалахад алдаа гарлаа.',
  submitLabel: 'Хадгалах',
  submittingLabel: 'Хадгалж байна...',
  success: 'Ачилт амжилттай засагдлаа',
  errorTitle: 'Хадгалж чадсангүй',
  error: 'Ачилтыг засахад алдаа гарлаа. Дахин оролдоно уу.',
  errorDismiss: 'Ойлголоо',
} as const

export const SHIPMENT_FORM_TEXT = {
  marketLabel: 'Чиглэл / Зах',
  stallSearchLabel: 'Лангуу хайх',
  stallSearchPlaceholder: 'Лангууны дугаараар хайх (ж.нь: А-12)...',
  ordersTitle: 'Захиалга сонгох',
  ordersSectionLabel: 'Ачилтанд оруулах захиалгууд',
  selectedSuffix: 'сонгосон',
  viewLabel: 'Харах горим',
  viewOrders: 'Захиалгаар',
  viewProducts: 'Бараагаар',
  ordersLoading: 'Захиалга ачаалж байна...',
  ordersLoadError: 'Захиалга ачаалахад алдаа гарлаа.',
} as const

export const SHIPMENT_ORDER_TEXT = {
  stallSuffix: 'лангуу',
  boxesUnit: 'хайрцаг',
  typesUnit: 'төрлийн бараа',
  edit: 'Засах',
  stallsLabel: 'Лангуу',
} as const

export const SHIPMENT_SUMMARY_TEXT = {
  title: 'Ачилтын хураангуй',
  orders: 'Нийт захиалга',
  ordersUnit: 'захиалга',
  types: 'Нийт барааны төрөл',
  typesUnit: 'төрөл',
  boxes: 'Нийт хайрцаг',
  boxesUnit: 'хайрцаг',
  total: 'Нийт дүн',
} as const

/** Лангуугаар хайхад тохирох захиалга байхгүй үед */
export const EMPTY_STALL_SEARCH: EmptyStateContent = {
  title: 'Тохирох лангуу олдсонгүй',
  description: 'Лангууны дугаараа өөрчлөөд дахин шалгана уу.',
}

/** Сонгосон захад ачилтанд оруулах захиалга байхгүй үед */
export const EMPTY_SHIPPABLE_ORDERS: EmptyStateContent = {
  title: 'Ачих захиалга алга',
  description: 'Энэ захад ачилтанд ороогүй баталгаажсан захиалга байхгүй байна.',
}

/** "Бараагаар" харагдацад сонгосон захиалга байхгүй үед */
export const EMPTY_SELECTED_PRODUCTS: EmptyStateContent = {
  title: 'Сонгосон захиалга алга',
  description: '«Захиалгаар» хэсгээс ачилтанд оруулах захиалгаа сонгоно уу.',
}

export const SHIPMENT_DELIVERY_TEXT = {
  title: 'Ачилтын захиалгууд',
  backLabel: 'Ачилтын жагсаалт руу буцах',
  loading: 'Ачаалж байна...',
  loadError: 'Ачилтын захиалга ачаалахад алдаа гарлаа.',
  stallSearchLabel: 'Лангуу хайх',
  stallSearchPlaceholder: 'Лангууны дугаараар хайх (ж.нь: А-12)...',
  summaryLabel: 'Ачилтын мэдээлэл',
  deliveredLabel: 'Хүргэгдсэн',
  deliveredUnit: 'захиалга',
  totalPrefix: 'Нийт',
  boxesUnit: 'хайрцаг',
  typesUnit: 'төрлийн бараа',
  ordersTitle: 'Багтсан захиалгууд',
  details: 'Дэлгэрэнгүй',
} as const

export const SHIPMENT_HANDOVER_TEXT = {
  closeLabel: 'Хаах',
  totalPrefix: 'Нийт:',
  boxesUnit: 'хайрцаг',
  handOver: 'Хүлээлцэх',
  handingOver: 'Хүлээлцэж байна...',
  close: 'Хаах',
  success: 'Амжилттай хүлээлцлээ',
  errorTitle: 'Хүлээлцэж чадсангүй',
  error: 'Захиалгыг хүлээлцэхэд алдаа гарлаа. Дахин оролдоно уу.',
  errorDismiss: 'Ойлголоо',
} as const

/** Хүргэлтийн дэлгэцэд лангуугаар хайхад тохирох захиалга байхгүй үед */
export const EMPTY_DELIVERY_ORDERS: EmptyStateContent = {
  title: 'Тохирох захиалга олдсонгүй',
  description: 'Лангууны дугаараа өөрчлөөд дахин шалгана уу.',
}
