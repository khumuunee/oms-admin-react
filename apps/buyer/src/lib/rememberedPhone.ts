const STORAGE_KEY = 'oms-buyer.phone'

/** "Намайг сана" сонгосон хэрэглэгчийн дугаар; байхгүй бол хоосон. */
export function getRememberedPhone(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? ''
  } catch {
    return ''
  }
}

/** `null` өгвөл мартана. */
export function setRememberedPhone(phone: string | null) {
  try {
    if (phone) localStorage.setItem(STORAGE_KEY, phone)
    else localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Storage хаалттай бол санахгүй.
  }
}
