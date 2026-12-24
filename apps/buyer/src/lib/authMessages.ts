import { AuthError } from '@/lib/authError'
import type { AuthErrorCode } from '@/types/auth'

export const AUTH_ERROR_TEXT: Record<AuthErrorCode, string> = {
  'phone-not-found': 'Энэ дугаар бүртгэлгүй байна.',
  'wrong-pin': 'PIN код буруу байна.',
  locked: 'Олон удаа буруу оруулсан тул түр түгжигдлээ. 5 минутын дараа дахин оролдоно уу.',
  'session-expired': 'Нэвтрэх хугацаа дууссан байна. Дахин нэвтэрнэ үү.',
  'session-changed': 'Өөр цонхонд хэрэглэгч солигдсон байна.',
  'device-revoked': 'Энэ төхөөрөмжийн зөвшөөрөл цуцлагдсан байна. Дугаараа оруулж дахин хүсэлт илгээнэ үү.',
  'device-not-approved': 'Энэ төхөөрөмж зөвшөөрөгдөөгүй байна. Дугаараа дахин оруулна уу.',
  'pin-setup-invalid': 'PIN код үүсгэх эрх хүчингүй болсон байна. Дугаараа дахин оруулна уу.',
  'phone-taken': 'Энэ дугаар бүртгэлтэй байна. Нэвтрэх хуудсаар орно уу.',
  'request-invalid': 'Энэ хүсэлтийг илгээх шаардлагагүй болсон байна. Дугаараа дахин оруулна уу.',
  'rate-limited': 'Хэт олон хүсэлт илгээсэн байна. Түр хүлээгээд дахин оролдоно уу.',
}

export function getAuthErrorText(error: Error | null): string | undefined {
  if (!error) return undefined
  return error instanceof AuthError ? AUTH_ERROR_TEXT[error.code] : 'Алдаа гарлаа. Дахин оролдоно уу.'
}

export const SESSION_TEXT = {
  loading: 'Ачаалж байна...',
  loadError: 'Серверт холбогдож чадсангүй.',
  retry: 'Дахин оролдох',
} as const

export const LOGIN_TEXT = {
  tagline: 'Захиалга, нийлүүлэлтийн систем',
  phoneTitle: 'Нэвтрэх',
  phoneDescription: 'Бүртгэлтэй утасны дугаараа оруулна уу.',
  phoneLabel: 'Утасны дугаар',
  phonePlaceholder: '9911-2233',
  remember: 'Дугаар сануулах',
  submit: 'Нэвтрэх',
  checking: 'Шалгаж байна...',
  registerQuestion: 'Бүртгэлгүй юу?',
  register: 'Бүртгүүлэх',
  pinTitle: 'PIN код оруулах',
  pinDescription: 'дугаарын 4 оронтой PIN кодыг оруулна уу.',
  pinLabel: 'PIN код',
  changePhone: 'Дугаар солих',
  forgotPin: 'PIN кодоо мартсан уу?',
  resetTitle: 'PIN код сэргээх',
  resetQuestion:
    'Хүсэлт илгээх үү? Админ баталсны дараа хуучин PIN код болон бусад төхөөрөмж хүчингүй болж, шинэ PIN код үүсгэнэ.',
  sendRequest: 'Хүсэлт илгээх',
  sendingRequest: 'Илгээж байна...',
  cancel: 'Болих',
  unblock: 'Блок гаргуулах хүсэлт илгээх',
  viewRequest: 'Харах',
} as const

export const CREATE_PIN_TEXT = {
  title: 'PIN код үүсгэх',
  description: 'дугаараар нэвтрэхэд ашиглах 4 оронтой PIN код үүсгэнэ үү.',
  newLabel: 'Шинэ PIN код',
  confirmLabel: 'PIN кодоо давтан оруулна уу',
  mismatch: 'PIN код таарахгүй байна. Шинээр оруулна уу.',
  submitting: 'Хадгалж байна...',
} as const

export const CHANGE_PIN_TEXT = {
  title: 'PIN солих',
  current: 'Одоогийн PIN код',
  currentHint: 'Таныг мөн эсэхийг баталгаажуулна',
  next: 'Шинэ PIN код',
  nextHint: 'Бусдад таагдахааргүй 4 оронтой тоо сонгоно уу',
  nextLabel: 'Шинэ код',
  confirm: 'Шинэ код давтах',
  submit: 'Хадгалах',
  submitting: 'Хадгалж байна...',
  success: 'PIN код амжилттай солигдлоо',
  incomplete: '4 оронтой PIN код оруулна уу.',
  same: 'Шинэ PIN код одоогийнхоос өөр байх ёстой.',
  mismatch: 'Шинэ PIN код таарахгүй байна.',
} as const

export const PROFILE_TEXT = {
  title: 'Миний мэдээлэл',
  name: 'Нэр',
  phone: 'Утасны дугаар',
  market: 'Зах',
  stall: 'Лангуу',
} as const

export const USER_MENU_TEXT = {
  version: 'OMS beta 0.1',
  copyright: `© ${new Date().getFullYear()} OMS. Бүх эрх хуулиар хамгаалагдсан.`,
  open: 'Хэрэглэгчийн цэс нээх',
  close: 'Цэс хаах',
  navLabel: 'Хэрэглэгчийн цэс',
  logout: 'Гарах',
  logoutTitle: 'Системээс гарах',
  logoutErrorTitle: 'Гарч чадсангүй',
  logoutError: 'Та нэвтэрсэн хэвээр байна. Холболтоо шалгаад дахин оролдоно уу.',
  logoutErrorDismiss: 'Ойлголоо',
  logoutQuestion: 'Та системээс гарахдаа итгэлтэй байна уу?',
} as const
