import type { AddOptionDialogContent, EmptyStateContent } from '@oms/shared/types/common'
import type { CustomerRequestType } from '@oms/shared/types/customerRequest'
import type { CustomerRequestErrorCode } from '@/lib/customerRequestError'

export const CUSTOMER_PAGE_TEXT = {
  title: 'Харилцагч',
  tabsLabel: 'Харилцагчийн хэсэг сонгох',
  requestsTab: 'Хүсэлт',
  listTab: 'Харилцагчид',
  requestCountSuffix: 'хүсэлт',
  customerCountSuffix: 'харилцагч',
  createLabel: 'Харилцагч нэмэх',
  loading: 'Ачаалж байна...',
  requestsLoadError: 'Хүсэлт ачаалахад алдаа гарлаа.',
  customersLoadError: 'Харилцагч ачаалахад алдаа гарлаа.',
} as const

export const CUSTOMER_FILTER_TEXT = {
  sectionLabel: 'Хайлт ба шүүлтүүр',
  marketLabel: 'Зах сонгох',
  typeLabel: 'Хүсэлтийн төрөл',
  statusLabel: 'Хүсэлтийн төлөв шүүлтүүр',
  searchPlaceholder: 'Лангуу, утас, нэр',
} as const

export const CUSTOMER_CARD_TEXT = {
  listLabel: 'Харилцагчийн жагсаалт',
  incomplete: 'Мэдээлэл дутуу',
  incompleteHint: 'Зах, лангуу, нэрийг бөглөсний дараа захиалгад сонгогдоно.',
  edit: 'Засах',
  call: 'Залгах',
} as const

export const CUSTOMER_REQUEST_TEXT = {
  listLabel: 'Харилцагчийн хүсэлтийн жагсаалт',
  extraPhone: 'Нэмэлт утас',
  approvedAt: 'Баталсан',
  returnedAt: 'Буцаасан',
  cancelledAt: 'Цуцлагдсан',
  expiresAt: 'Хүчинтэй хугацаа',
  requiresCode: 'Код шаардана',
  duplicatePrefix: 'Энэ дугаараас',
  duplicateSuffix: 'хүсэлт зэрэг ирсэн байна. Аль төхөөрөмжөөс илгээснийг утсаар тодруулна уу.',
  returnReason: 'Буцаасан шалтгаан',
  approve: 'Батлах',
  approving: 'Баталж байна...',
  return: 'Буцаах',
  approveSuccess: 'Хүсэлт амжилттай батлагдлаа',
  returnSuccess: 'Хүсэлтийг буцаалаа',
  errorTitle: 'Хадгалж чадсангүй',
  error: 'Хүсэлтийг шийдвэрлэхэд алдаа гарлаа. Дахин оролдоно уу.',
  phoneTaken: 'Энэ дугаар аль хэдийн бүртгэлтэй байна. Хүсэлтийг шалтгаантай нь буцаана уу.',
  errorDismiss: 'Ойлголоо',
} as const

export const REQUEST_ERROR_TEXT: Record<CustomerRequestErrorCode, string> = {
  'wrong-code': 'Код буруу байна. Харилцагчаас дахин лавлана уу.',
  'too-many-attempts': 'Олон удаа буруу код оруулсан тул хүсэлт цуцлагдлаа. Харилцагч дахин хүсэлт илгээнэ.',
  'already-resolved': 'Энэ хүсэлт аль хэдийн шийдвэрлэгдсэн эсвэл цуцлагдсан байна.',
  expired: 'Хүсэлтийн хугацаа дууссан байна. Харилцагч дахин хүсэлт илгээнэ.',
}

export const APPROVE_REQUEST_TEXT = {
  sentAt: 'Илгээсэн:',
  call: 'Залгах',
  codeLabel: 'Харилцагчийн хэлсэн 6 оронтой код',
  codePlaceholder: '000000',
  phoneConfirmed: 'Бүртгэлтэй дугаараар нь ярьж, өөрөө хүсэлт илгээснийг баталгаажуулсан',
  cancel: 'Болих',
  close: 'Хаах',
} as const

interface ApproveText {
  title: string
  /** Өмнө нь утасны дугаар залгагдана */
  description: string
}

export const REQUEST_APPROVE_TEXT: Record<CustomerRequestType, ApproveText> = {
  register: {
    title: 'Бүртгэх хүсэлтийг батлах уу?',
    description: 'дугаартай харилцагчийг илгээсэн мэдээллээр нь бүртгэнэ. Харилцагч анх нэвтрэхдээ PIN кодоо үүсгэнэ.',
  },
  device: {
    title: 'Шинэ төхөөрөмжийг зөвшөөрөх үү?',
    description: 'дугаараар шинэ төхөөрөмжөөс нэвтрэх боломжтой болно. PIN код, өмнөх төхөөрөмжүүд хэвээр үлдэнэ.',
  },
  'pin-reset': {
    title: 'PIN код сэргээхийг батлах уу?',
    description: 'дугаарын хуучин PIN код, бусад төхөөрөмжийн зөвшөөрөл цуцлагдана. Харилцагч хүсэлт илгээсэн төхөөрөмжөөсөө шинэ PIN код үүсгэнэ.',
  },
  'pin-unblock': {
    title: 'PIN кодыг блокоос гаргах уу?',
    description: 'дугаарын блок арилж, харилцагч одоогийн PIN кодоороо дахин нэвтэрнэ.',
  },
}

export const REQUEST_RETURN_DIALOG: AddOptionDialogContent = {
  title: 'Хүсэлт буцаах',
  description: 'Буцаасан шалтгааныг харилцагчид харуулна.',
  fieldLabel: 'Шалтгаан',
  placeholder: 'Жишээ: Гэрээ хийгдээгүй байна',
  submitLabel: 'Буцаах',
  cancelLabel: 'Болих',
}

export const EMPTY_REQUESTS: EmptyStateContent = {
  title: 'Хүсэлт алга байна',
  description: 'Харилцагч хүсэлт илгээхэд энд харагдана.',
}

export const EMPTY_FILTERED_REQUESTS: EmptyStateContent = {
  title: 'Тохирох хүсэлт олдсонгүй',
  description: 'Хайлт, төрөл эсвэл төлөвөө өөрчлөөд дахин шалгана уу.',
}

export const EMPTY_CUSTOMERS: EmptyStateContent = {
  title: 'Харилцагч бүртгэгдээгүй байна',
  description: 'Баруун дээд товчоор шинэ харилцагч нэмнэ үү.',
}

export const EMPTY_FILTERED_CUSTOMERS: EmptyStateContent = {
  title: 'Тохирох харилцагч олдсонгүй',
  description: 'Хайлт эсвэл захаа өөрчлөөд дахин шалгана уу.',
}

export const CUSTOMER_FORM_TEXT = {
  createTitle: 'Харилцагч нэмэх',
  editTitle: 'Харилцагч засах',
  backLabel: 'Харилцагчийн жагсаалт руу буцах',
  loading: 'Ачаалж байна...',
  loadError: 'Мэдээлэл ачаалахад алдаа гарлаа.',
  phoneTaken: 'Энэ дугаар өөр харилцагч дээр бүртгэлтэй байна.',
  submit: 'Хадгалах',
  submitting: 'Хадгалж байна...',
  createSuccess: 'Харилцагч амжилттай нэмэгдлээ',
  updateSuccess: 'Харилцагчийн мэдээлэл хадгалагдлаа',
  errorTitle: 'Хадгалж чадсангүй',
  error: 'Харилцагч хадгалахад алдаа гарлаа. Дахин оролдоно уу.',
  errorDismiss: 'Ойлголоо',
} as const
