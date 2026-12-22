/** Падааны хүснэгтийн мөр. Бараа каталогоос устсан бол ширхэгийн мэдээлэл байхгүй. */
export interface OrderSlipRow {
  productId: string
  name: string
  /** Хайрцагны тоо */
  boxes: number
  /** Нэг хайрцаг дахь ширхэг */
  unitsPerBox?: number
  /** Нийт ширхэг */
  units?: number
  /** Нэг ширхэгийн үнэ (₮) */
  unitPrice?: number
  /** Мөрийн нийт үнэ (₮) */
  amount: number
}

/** Падаан гаргаж буй байгууллага */
export interface SlipCompany {
  name: string
  /** Банк, дансны дугаар */
  account: string
}
