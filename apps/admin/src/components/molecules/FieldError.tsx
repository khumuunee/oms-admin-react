export interface FieldErrorProps {
  id: string
  children?: string
}

/** Талбарын доорх алдаа; input-ийн `aria-describedby`-д `id`-г нь өгнө. */
export function FieldError({ id, children }: FieldErrorProps) {
  if (!children) return null
  return (
    <p id={id} role="alert" className="text-sm text-red-600">
      {children}
    </p>
  )
}
