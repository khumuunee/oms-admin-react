/** Зөвхөн утсаар бүртгүүлсэн харилцагчийн `market`, `stall`, `contactName` хоосон мөр байна. */
export interface Customer {
  id: string
  /** Захын нэр, ж: "Нарантуул 1" */
  market: string
  /** Лангууны дугаар, ж: "320А" */
  stall: string
  contactName: string
  /** ж: "+976 9911-4820" */
  phone: string
  /** Нэмэлт утас (заавал биш), `phone`-той ижил хэлбэртэй. Нэвтрэхэд ашиглахгүй. */
  extraPhone?: string
}
