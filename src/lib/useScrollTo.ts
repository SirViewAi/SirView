import { useCallback } from 'react'
import { useLenis } from 'lenis/react'

/** Çapa kaydırması: Lenis varsa onunla, yoksa tarayıcıyla. "#top" sayfa başıdır. */
export function useScrollTo() {
  const lenis = useLenis()

  return useCallback(
    (hash: string) => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const target = hash === '#top' ? 0 : document.querySelector<HTMLElement>(hash)
      if (target === null) return
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.4, immediate: reduce })
      } else if (target === 0) {
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
      } else {
        target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
      }
    },
    [lenis],
  )
}
