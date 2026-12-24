import type { CustomerRequestStatus, CustomerRequestType } from '@oms/shared/types/customerRequest'

export const REQUEST_TYPE_LABELS: Record<CustomerRequestType, string> = {
  register: 'Бүртгүүлэх хүсэлт',
  device: 'Шинэ төхөөрөмж бүртгүүлэх хүсэлт',
  'pin-reset': 'PIN код сэргээх хүсэлт',
  'pin-unblock': 'PIN кодын блок гаргуулах хүсэлт',
}

export const REQUEST_STATUS_TITLES: Record<CustomerRequestStatus, string> = {
  new: 'Хүсэлт хянагдаж байна',
  approved: 'Хүсэлт баталгаажлаа',
  returned: 'Хүсэлт буцаагдсан',
  expired: 'Хүсэлтийн хугацаа дууссан',
  cancelled: 'Хүсэлт цуцлагдсан',
}

export const ACCESS_REQUEST_TEXT = {
  loading: 'Ачаалж байна...',
  loadError: 'Хүсэлтийн мэдээлэл ачаалахад алдаа гарлаа.',
  codeLabel: 'Баталгаажуулах дугаар',
  callWithCode: 'Бүртгэлтэй дугаараасаа админ руу залгаж, энэ дугаарыг хэлнэ үү.',
  call: 'Бүртгүүлж буй дугаараасаа админ руу залгаж хүсэлтээ баталгаажуулна уу.',
  codeWarning: 'Энэ дугаарыг админаас өөр хүнд бүү хэлээрэй.',
  sameDevice: 'Баталгаажсаны дараа энэ төхөөрөмж, энэ browser-оороо нэвтэрнэ үү.',
  expiresAt: 'Хүчинтэй хугацаа:',
  returnReason: 'Шалтгаан:',
  expired: 'Хүсэлтийг хугацаанд нь баталгаажуулаагүй байна. Дахин илгээнэ үү.',
  cancelled: 'Энэ хүсэлт хүчингүй болсон. Шаардлагатай бол дахин илгээнэ үү.',
  approved: 'Одоо дугаараараа нэвтэрнэ үү.',
  callAdmin: 'Админ руу залгах',
  renew: 'Шинэ дугаар авах',
  resend: 'Дахин илгээх',
  submitting: 'Илгээж байна...',
  login: 'Нэвтрэх',
  backToLogin: 'Нэвтрэх хуудас руу буцах',
} as const

/** Дугаар шалгасны дараах pop-up-ууд */
export const PHONE_STATUS_TEXT = {
  notFoundTitle: 'Бүртгэлгүй дугаар',
  notFound: 'дугаар бүртгэлгүй байна. Бүртгүүлэх хүсэлт илгээх үү?',
  register: 'Бүртгүүлэх',
  deviceTitle: 'Өөр төхөөрөмж байна',
  device: 'дугаар энэ төхөөрөмж дээр баталгаажаагүй байна. Шинэ төхөөрөмж бүртгүүлэх хүсэлт илгээнэ үү.',
  send: 'Хүсэлт илгээх',
  forgotPin: 'PIN кодоо мартсан бол энд дарна уу',
  cancel: 'Болих',
} as const

export const REGISTER_TEXT = {
  title: 'Бүртгүүлэх',
  description: 'Мэдээллээ бөглөж хүсэлт илгээнэ үү. Админ шалгаж баталгаажуулна.',
  ownPhoneNotice: 'Өөрийн ашигладаг дугаар, утаснаасаа илгээнэ үү. Админ энэ дугаараар ярьж баталгаажуулна.',
  loading: 'Ачаалж байна...',
  loadError: 'Мэдээлэл ачаалахад алдаа гарлаа.',
  submit: 'Хүсэлт илгээх',
  submitting: 'Илгээж байна...',
  backToLogin: 'Нэвтрэх хуудас руу буцах',
  errorTitle: 'Илгээж чадсангүй',
  error: 'Хүсэлт илгээхэд алдаа гарлаа. Дахин оролдоно уу.',
  errorDismiss: 'Ойлголоо',
} as const
