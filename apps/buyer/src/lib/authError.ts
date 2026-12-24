import type { AuthErrorCode } from '@/types/auth'

/** Нэвтрэлтийн хүлээгдэж буй алдаа (сүлжээний алдаанаас ялгана). */
export class AuthError extends Error {
  readonly code: AuthErrorCode

  constructor(code: AuthErrorCode) {
    super(code)
    this.name = 'AuthError'
    this.code = code
  }
}

export const isAuthError = (error: unknown, code: AuthErrorCode): boolean =>
  error instanceof AuthError && error.code === code
