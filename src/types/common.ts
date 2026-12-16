export interface Option<T extends string> {
  value: T
  label: string
}

/** Хоосон төлөвийн текстүүд (гарчиг, тайлбар, үйлдлийн товч). */
export interface EmptyStateContent {
  title: string
  description: string
  actionLabel?: string
}
