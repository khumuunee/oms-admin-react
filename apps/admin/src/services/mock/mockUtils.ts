/** ТҮР — mock "сервер"-үүдийн нийтлэг туслахууд. BE холбогдоход устгана. */

/** URL-д `?mock=<flag>` байгаа эсэх. */
export const hasMockFlag = (flag: string) =>
  typeof window !== 'undefined' && new URLSearchParams(window.location.search).getAll('mock').includes(flag)

export const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
