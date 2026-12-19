import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { prefersReducedMotion } from '../utils'

// Short brand intro that wipes away — also acts as the page-load transition.
export default function Loader({ onDone }) {
  const root = useRef(null)
  useEffect(() => {
    if (prefersReducedMotion()) { onDone(); return }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: onDone })
      tl.fromTo('.ld-word span', { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: 'power4.out', stagger: 0.07 })
        .fromTo('.ld-bar', { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'power2.inOut' }, '<0.1')
        .to('.ld-inner', { autoAlpha: 0, y: -20, duration: 0.35, ease: 'power2.in' }, '+=0.15')
        .to(root.current, { yPercent: -100, duration: 0.8, ease: 'power4.inOut' }, '-=0.1')
    }, root)
    return () => ctx.revert()
  }, [onDone])
  return (
    <div ref={root} className="fixed inset-0 z-[100] grid place-items-center bg-ink" aria-hidden="true">
      <div className="ld-inner text-center">
        <div className="ld-word flex justify-center overflow-hidden font-display text-6xl font-extrabold tracking-[0.2em] text-white sm:text-8xl">
          {'ZAID'.split('').map((c, i) => <span key={i} className="inline-block">{c}</span>)}
        </div>
        <div className="ld-bar mx-auto mt-5 h-px w-40 origin-left bg-gradient-to-r from-volt via-volt2 to-iris" />
        <p className="mt-4 text-[0.7rem] uppercase tracking-[0.4em] text-white/50">Digital Marketing &amp; Automation</p>
      </div>
    </div>
  )
}
