import { AuthError } from '@/lib/authError'
import type { AuthErrorCode } from '@/types/auth'

const AUTH_ERROR_TEXT: Record<AuthErrorCode, string> = {
  'phone-not-found': 'Та манай системд бүртгэлгүй байна. Эхлээд манайхтай гэрээ хийж бүртгэлээ үүсгэнэ үү.',
  'wrong-pin': 'PIN код буруу байна.',
  locked: 'Олон удаа буруу оруулсан тул түр түгжигдлээ. 5 минутын дараа дахин оролдоно уу.',
}

export function getAuthErrorText(error: Error | null): string | undefined {
  if (!error) return undefined
  return error instanceof AuthError ? AUTH_ERROR_TEXT[error.code] : 'Алдаа гарлаа. Дахин оролдоно уу.'
}

/** Бүртгэлгүй дугаарын анхааруулах pop-up: "Дэлгэрэнгүй мэдээллийг oms.mn сайтаас авна уу." */
export const REGISTER_INFO = {
  title: 'Бүртгэлгүй дугаар',
  dismiss: 'Ойлголоо',
  before: 'Дэлгэрэнгүй мэдээллийг',
  linkLabel: 'oms.mn',
  url: 'https://oms.mn',
  after: 'сайтаас авна уу.',
} as const

export const LOGIN_TEXT = {
  tagline: 'Захиалга, нийлүүлэлтийн систем',
  phoneTitle: 'Нэвтрэх',
  phoneDescription: 'Бүртгэлтэй утасны дугаараа оруулна уу.',
  phoneLabel: 'Утасны дугаар',
  phonePlaceholder: '9911-2233',
  remember: 'Намайг сана',
  submit: 'Нэвтрэх',
  checking: 'Шалгаж байна...',
  pinTitle: 'PIN код оруулах',
  pinDescription: 'дугаарын 4 оронтой PIN кодыг оруулна уу.',
  pinLabel: 'PIN код',
  changePhone: 'Дугаар солих',
  forgotPin: 'PIN кодоо мартсан бол админд хандана уу.',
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
  logoutQuestion: 'Та системээс гарахдаа итгэлтэй байна уу?',
} as const
