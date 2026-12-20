'use client'

import Lenis from 'lenis'
import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from 'react'

type ScrollApi = {
  scrollTo: (id: string) => void
  stop: () => void
  start: () => void
}

const ScrollContext = createContext<ScrollApi>({
  scrollTo: () => {},
  stop: () => {},
  start: () => {},
})

export const useSmoothScroll = () => useContext(ScrollContext)

/** Lenis-driven inertia scrolling; falls back to native scrolling for reduced-motion users */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true })
    lenisRef.current = lenis
    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    })
    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const scrollTo = useCallback((id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: id === 'home' ? 0 : -72 })
    } else {
      target.scrollIntoView({ behavior: 'auto', block: 'start' })
    }
    // Move focus for keyboard and screen reader users without a second jump
    target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
    history.replaceState(null, '', `#${id}`)
  }, [])

  const stop = useCallback(() => lenisRef.current?.stop(), [])
  const start = useCallback(() => lenisRef.current?.start(), [])

  return <ScrollContext.Provider value={{ scrollTo, stop, start }}>{children}</ScrollContext.Provider>
}
