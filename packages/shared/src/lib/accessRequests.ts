/** Buyer-ийн дэлгэцэд гарч, admin-д утсаар хэлдэг баталгаажуулах кодын урт */
export const ACCESS_CODE_LENGTH = 6

/** Шийдвэрлээгүй хүсэлтийн хүчинтэй хугацаа */
export const REQUEST_TTL_HOURS = 48
export const REQUEST_TTL_MS = REQUEST_TTL_HOURS * 60 * 60 * 1000

/** "482913" → "482 913" */
export function formatAccessCode(code: string): string {
  return code.length > 3 ? `${code.slice(0, 3)} ${code.slice(3)}` : code
}
