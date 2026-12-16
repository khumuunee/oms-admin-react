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

/** "Шинэ ... нэмэх" цонхны текстүүд. */
export interface AddOptionDialogContent {
  title: string
  description: string
  fieldLabel: string
  placeholder: string
  submitLabel: string
  cancelLabel: string
}
