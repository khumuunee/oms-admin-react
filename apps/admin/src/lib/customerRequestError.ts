/**
 * - `wrong-code`        — харилцагчийн хэлсэн код таарахгүй
 * - `too-many-attempts` — олон удаа буруу код оруулсан тул хүсэлт цуцлагдсан
 * - `already-resolved`  — өөр админ шийдвэрлэсэн, эсвэл харилцагч шинэ хүсэлтээр сольсон
 * - `expired`           — хүсэлтийн хугацаа дууссан
 */
export type CustomerRequestErrorCode = 'wrong-code' | 'too-many-attempts' | 'already-resolved' | 'expired'

/** Хүсэлт шийдвэрлэх үеийн хүлээгдэж буй алдаа (сүлжээний алдаанаас ялгана). */
export class CustomerRequestError extends Error {
  readonly code: CustomerRequestErrorCode

  constructor(code: CustomerRequestErrorCode) {
    super(code)
    this.name = 'CustomerRequestError'
    this.code = code
  }
}
