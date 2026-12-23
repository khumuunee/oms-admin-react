export interface AuthUser {
  id: string
  name: string
  /** Улсын кодгүй 8 орон, ж: "99112233" */
  phone: string
  /** Захын нэр, ж: "Нарантуул 1" */
  market: string
  /** Лангууны дугаар, ж: "320А" */
  stall: string
}

export interface Session {
  token: string
  user: AuthUser
}

export interface LoginInput {
  phone: string
  pin: string
}

export interface ChangePinInput {
  currentPin: string
  newPin: string
}

export type AuthErrorCode = 'phone-not-found' | 'wrong-pin' | 'locked'

/** `/login` болон цэсний дэд хуудас руу дамжуулах буцах хаяг */
export interface FromLocationState {
  from?: string
}
