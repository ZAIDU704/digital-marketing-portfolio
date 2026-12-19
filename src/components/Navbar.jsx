import { useEffect, useState } from 'react'
import Icon from './Icon'
import { scrollToId } from '../lib/gsap'
import { site } from '../data/site'

const links = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['services', 'Services'],
  ['projects', 'Projects'],
  ['journey', 'Journey'],
  ['showcase', 'Showcase'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const ids = [...links.map((l) => l[0]), 'contact']
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => document.getElementById(id) && io.observe(document.getElementById(id)))
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id) => (e) => { e.preventDefault(); setOpen(false); setTimeout(() => scrollToId(id), open ? 150 : 0) }

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? 'bg-ink/75 backdrop-blur-xl border-b border-white/[0.06]' : 'border-b border-transparent'}`}>
      <nav className="container-x flex h-16 items-center justify-between lg:h-[4.5rem]" aria-label="Main">
        <a href="#top" onClick={go('top')} className="flex items-center gap-3" aria-label={`${site.nickname} — back to top`}>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-volt to-iris font-display text-sm font-extrabold text-white shadow-glow">Z</span>
          <span className="font-display text-lg font-bold tracking-[0.18em] text-white">ZAID</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={go(id)}
                className={`rounded-full px-4 py-2 text-sm transition ${active === id ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white'}`}
                aria-current={active === id ? 'true' : undefined}>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href="#contact" onClick={go('contact')} className="btn btn-primary hidden !min-h-[2.5rem] !px-5 sm:inline-flex">Let’s Connect</a>
          <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-white lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </nav>

      <div id="mobile-menu" className={`lg:hidden fixed inset-x-0 top-16 bottom-0 bg-ink/95 backdrop-blur-2xl transition-all duration-300 ${open ? 'visible opacity-100' : 'invisible opacity-0 pointer-events-none'}`}>
        <ul className="container-x flex flex-col gap-1 py-8">
          {[...links, ['contact', 'Contact']].map(([id, label], i) => (
            <li key={id} style={{ transitionDelay: open ? `${i * 40}ms` : '0ms' }} className={`transition-all duration-500 ${open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}>
              <a href={`#${id}`} onClick={go(id)} className="flex items-center justify-between border-b border-white/[0.07] py-4 font-display text-2xl font-semibold text-white">
                {label}<Icon name="arrow" className="h-5 w-5 text-volt2" />
              </a>
            </li>
          ))}
          <li className="pt-6">
            <a href={`mailto:${site.email}`} className="btn btn-primary w-full"><Icon name="mail" className="h-5 w-5" />Email ZAID</a>
          </li>
        </ul>
      </div>
    </header>
  )
}
