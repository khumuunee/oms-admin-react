import type { Customer } from './customer'

/**
 * - `register`    — шинээр бүртгүүлэх (админ баталбал харилцагч үүснэ)
 * - `device`      — бүртгэлтэй харилцагч шинэ төхөөрөмжөөс нэвтрэх
 * - `pin-reset`   — мартсан PIN кодоо сэргээх (бусад төхөөрөмжийн зөвшөөрөл цуцлагдана)
 * - `pin-unblock` — олон удаа буруу оруулж түгжигдсэн PIN-ийг нээлгэх
 */
export type CustomerRequestType = 'register' | 'device' | 'pin-reset' | 'pin-unblock'

/**
 * - `new`       — харилцагч илгээсэн, шийдвэрлээгүй
 * - `approved`  — админ баталсан
 * - `returned`  — админ шалтгаантай буцаасан
 * - `expired`   — хугацаанд нь шийдвэрлээгүй
 * - `cancelled` — шинэ хүсэлтээр солигдсон, эсвэл систем цуцалсан
 */
export type CustomerRequestStatus = 'new' | 'approved' | 'returned' | 'expired' | 'cancelled'

/** Харилцагчийн апп-аас илгээсэн хүсэлт (админд харагдах хэлбэр: зөв код хэзээ ч орохгүй) */
export interface CustomerRequest {
  id: string
  type: CustomerRequestType
  status: CustomerRequestStatus
  /** ж: "+976 9911-4820" */
  phone: string
  /** Бүртгэлтэй харилцагч (`register` хүсэлтэд байхгүй) */
  customer?: Customer
  /** Бүртгүүлэх формоор ирсэн мэдээлэл (зөвхөн `register` хүсэлтэд) */
  registration?: Omit<Customer, 'id' | 'phone'>
  /** Батлахад харилцагчийн хэлсэн 6 оронтой код шаардлагатай эсэх; сервер төхөөрөмжийн түүхээр шийднэ. */
  requiresCode: boolean
  /** Илгээсэн огноо, ISO 8601 */
  createdAt: string
  /** Энэ хугацаанаас хойш батлах боломжгүй, ISO 8601 */
  expiresAt: string
  /** Баталсан / буцаасан / цуцлагдсан огноо, ISO 8601 */
  resolvedAt?: string
  /** Шийдвэрлэсэн админы нэр */
  resolvedBy?: string
  /** Зөвхөн `returned` үед */
  returnReason?: string
}
