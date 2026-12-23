import type { AddOptionDialogContent, EmptyStateContent } from '@oms/shared/types/common'

export const PAYMENT_PAGE_TEXT = {
  title: 'Тооцоо',
  countSuffix: 'хүсэлт',
  loading: 'Ачаалж байна...',
  loadError: 'Төлбөр ачаалахад алдаа гарлаа.',
} as const

export const PAYMENT_FILTER_TEXT = {
  sectionLabel: 'Хайлт ба шүүлтүүр',
  marketLabel: 'Зах сонгох',
  searchPlaceholder: 'Лангуу, утас, нэр, хүсэлтийн дугаар',
  statusLabel: 'Төлбөрийн төлөв шүүлтүүр',
} as const

export const PAYMENT_CARD_TEXT = {
  listLabel: 'Төлбөрийн хүсэлтийн жагсаалт',
  totalPrefix: 'Нийт',
  ordersUnit: 'захиалга',
  details: 'Дэлгэрэнгүй харах',
} as const

/** Шүүлтүүрт тохирох хүсэлт байхгүй үед */
export const EMPTY_FILTERED_PAYMENTS: EmptyStateContent = {
  title: 'Тохирох төлбөр олдсонгүй',
  description: 'Хайлт, зах эсвэл төлөвөө өөрчлөөд дахин шалгана уу.',
}

/** Огт хүсэлт ирээгүй үед */
export const EMPTY_PAYMENTS: EmptyStateContent = {
  title: 'Төлбөрийн хүсэлт алга байна',
  description: 'Харилцагч төлбөрийн хүсэлт илгээхэд энд харагдана.',
}

export const PAYMENT_DETAIL_TEXT = {
  title: 'Төлбөрийн дэлгэрэнгүй',
  backLabel: 'Төлбөрийн жагсаалт руу буцах',
  loading: 'Ачаалж байна...',
  loadError: 'Төлбөрийн мэдээлэл ачаалахад алдаа гарлаа.',
  summaryLabel: 'Төлбөрийн мэдээлэл',
  createdAt: 'Илгээсэн',
  approvedAt: 'Баталсан',
  returnedAt: 'Буцаасан',
  orderCount: 'Нийт захиалга',
  total: 'Нийт дүн',
  returnReason: 'Буцаасан шалтгаан',
  ordersTitle: 'Төлбөрт багтсан захиалгууд',
  boxesUnit: 'хайрцаг',
  typesUnit: 'төрлийн бараа',
  approve: 'Төлбөр батлах',
  approving: 'Баталж байна...',
  return: 'Буцаах',
  approveSuccess: 'Төлбөр амжилттай батлагдлаа',
  returnSuccess: 'Төлбөрийн хүсэлтийг буцаалаа',
  errorTitle: 'Хадгалж чадсангүй',
  error: 'Төлбөрийн хүсэлтийг шийдвэрлэхэд алдаа гарлаа. Дахин оролдоно уу.',
  errorDismiss: 'Ойлголоо',
} as const

export const PAYMENT_APPROVE_TEXT = {
  title: 'Төлбөрийг батлах уу?',
  /** Өмнө нь нийт дүн залгагдана */
  description: 'дансанд орсныг шалгасан бол батална уу. Багтсан захиалгуудын зээл хаагдана.',
  confirm: 'Батлах',
} as const

export const PAYMENT_RETURN_DIALOG: AddOptionDialogContent = {
  title: 'Төлбөрийн хүсэлт буцаах',
  description: 'Захиалгууд «Зээлээр авсан» төлөвтэй хэвээр үлдэнэ.',
  fieldLabel: 'Шалтгаан',
  placeholder: 'Жишээ: Дүн зөрүүтэй байна',
  submitLabel: 'Буцаах',
  cancelLabel: 'Болих',
}
