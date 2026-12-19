import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { prefersReducedMotion } from '../utils'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  const offset = window.innerWidth < 1024 ? 64 : 76
  if (prefersReducedMotion()) {
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - offset)
  } else {
    gsap.to(window, { duration: 1.1, ease: 'power3.inOut', scrollTo: { y: el, offsetY: offset, autoKill: true } })
  }
  history.replaceState(null, '', `#${id}`)
}

export { gsap, ScrollTrigger }
