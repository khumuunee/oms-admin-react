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
