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

/** Нэмэх / засах / бүртгүүлэх үед API руу илгээх өгөгдөл */
export interface CustomerInput {
  /** Улсын кодгүй 8 орон, ж: "99114820" */
  phone: string
  /** 8 орон, байхгүй бол хоосон мөр */
  extraPhone: string
  market: string
  stall: string
  contactName: string
}
