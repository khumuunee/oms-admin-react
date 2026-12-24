import type { AddOptionDialogContent } from '../types/common'
import type { CustomerInput } from '../types/customer'

export const EMPTY_CUSTOMER_INPUT: CustomerInput = { phone: '', extraPhone: '', market: '', stall: '', contactName: '' }

/** Харилцагчийн формын талбарууд: admin-ы нэмэх / засах, buyer-ийн бүртгүүлэх хуудсанд ижил. */
export const CUSTOMER_FIELD_TEXT = {
  phoneLabel: 'Утасны дугаар',
  phonePlaceholder: '9911-2233',
  phoneHint: '8 оронтой утасны дугаар оруулна уу',
  extraPhoneLabel: 'Нэмэлт утасны дугаар (заавал биш)',
  extraPhoneSame: 'Үндсэн утасны дугаараас өөр дугаар оруулна уу.',
  marketLabel: 'Зах',
  marketPlaceholder: 'Зах сонгоно уу',
  addMarketLabel: 'Шинэ зах нэмэх',
  stallLabel: 'Лангуу',
  stallPlaceholder: 'Жишээ: 320А',
  nameLabel: 'Нэр',
  namePlaceholder: 'Жишээ: Б. Батболд',
} as const

export const ADD_MARKET_DIALOG: AddOptionDialogContent = {
  title: 'Шинэ зах нэмэх',
  description: 'Жагсаалтад байхгүй захын нэрийг оруулна уу.',
  fieldLabel: 'Захын нэр',
  placeholder: 'Жишээ: Барс 2',
  submitLabel: 'Нэмэх',
  cancelLabel: 'Болих',
}
