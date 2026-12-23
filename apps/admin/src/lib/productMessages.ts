import type { EmptyStateContent } from '@oms/shared/types/common'

/** Ямар ч бараа бүртгэгдээгүй үеийн хоосон төлөв. */
export const EMPTY_CATALOG_CONTENT: EmptyStateContent = {
  title: 'Бараа бүртгэгдээгүй байна',
  description: 'Та одоогоор бараа бүртгээгүй байна. Анхны бараагаа нэмж каталогоо үүсгэнэ үү.',
  actionLabel: 'Бараа нэмэх',
}

/** Бараа устгах pop-up болон toast-ын текстүүд. */
export const PRODUCT_DELETE_TEXT = {
  title: 'Бараа устгах',
  /** "Та энэ барааг (<нэр>) устгахдаа итгэлтэй байна уу?" */
  questionBefore: 'Та энэ барааг (',
  questionAfter: ') устгахдаа итгэлтэй байна уу?',
  confirmLabel: 'Устгах',
  cancelLabel: 'Болих',
  success: 'Бараа амжилттай устгагдлаа',
  error: 'Бараа устгахад алдаа гарлаа. Дахин оролдоно уу.',
} as const
