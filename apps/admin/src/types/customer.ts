/** Нэмэх / засах үед API руу илгээх өгөгдөл */
export interface CustomerInput {
  /** Улсын кодгүй 8 орон, ж: "99114820" */
  phone: string
  /** 8 орон, байхгүй бол хоосон мөр */
  extraPhone: string
  market: string
  stall: string
  contactName: string
}

export interface CustomerFilterState {
  search: string
  /** `all` эсвэл захын нэр */
  market: string
}

export type CustomersTab = 'requests' | 'list'

/** Жагсаалт руу буцахдаа дамжуулах router state */
export interface CustomersLocationState {
  /** Scroll хийж очоод тодруулах харилцагчийн id */
  highlightId: string
}
