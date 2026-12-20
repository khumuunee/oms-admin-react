import { useEffect, useRef } from 'react'

/** Тодруулах үед элементийг дэлгэцийн голд scroll хийнэ. `animate-card-highlight`-тай хамт хэрэглэнэ. */
export function useHighlightScroll<T extends HTMLElement>(isHighlighted: boolean) {
  const ref = useRef<T>(null)

  useEffect(() => {
    if (!isHighlighted) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ref.current?.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' })
  }, [isHighlighted])

  return ref
}
