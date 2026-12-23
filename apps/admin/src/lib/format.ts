const numberFormatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })

/** 180000 → "180,000₮" */
export function formatMNT(amount: number): string {
  return `${numberFormatter.format(amount)}₮`
}

/** 180000 → "180,000" (₮ тэмдэггүй, input-д харуулах) */
export function formatNumber(amount: number): string {
  return numberFormatter.format(amount)
}

/** "180,000₮" → "180000" — зөвхөн цифр үлдээнэ. */
export function toDigits(value: string): string {
  return value.replace(/\D/g, '')
}

const dateTimeFormatter = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Ulaanbaatar',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
})

/** ISO → "2026/12/15 09:42" (Улаанбаатарын цагаар) */
export function formatDateTime(iso: string): string {
  return dateTimeFormatter.format(new Date(iso)).replaceAll('-', '/')
}

const dateKeyFormatter = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Ulaanbaatar',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

/** ISO → "2026-12-15" (Улаанбаатарын цагаар, date input-ийн утга) */
export function toDateKey(iso: string): string {
  return dateKeyFormatter.format(new Date(iso))
}

/** "2026-12-22" → "2026-11-22". Өмнөх сард тэр өдөр байхгүй бол сарын сүүлийн өдөр. */
export function monthBefore(dateKey: string): string {
  const [year, month, day] = dateKey.split('-').map(Number)
  const lastDay = new Date(Date.UTC(year, month - 1, 0)).getUTCDate()
  return new Date(Date.UTC(year, month - 2, Math.min(day, lastDay))).toISOString().slice(0, 10)
}

/** "2026-12-15" → "12/15" */
export function formatMonthDay(dateKey: string): string {
  return dateKey.slice(5).replace('-', '/')
}
