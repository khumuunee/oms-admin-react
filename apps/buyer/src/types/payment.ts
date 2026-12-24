import type { Payment } from '@oms/shared/types/payment'

/** Нэвтэрсэн харилцагчийн өөрийнх нь төлбөрийн хүсэлт */
export type MyPayment = Omit<Payment, 'customer'>

/** Хүсэлт илгээх өгөгдөл. Дүнг ЗОРИУД агуулаагүй: сервер захиалгаас тооцно. */
export interface PaymentInput {
  orderIds: string[]
}

/** Мөнгө хүлээн авах данс */
export interface BankAccount {
  bankName: string
  accountNumber: string
  accountName: string
}

export type PaymentTab = 'credit' | 'requests'

/** Хүсэлт илгээх хуудас руу дамжуулах router state */
export interface PaymentCreateLocationState {
  orderIds: string[]
}

/** Жагсаалт руу буцахдаа дамжуулах router state */
export interface PaymentsLocationState {
  /** Scroll хийж очоод тодруулах хүсэлтийн id */
  highlightId: string
}
